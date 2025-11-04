import type { Express } from "express";
import { createServer, type Server } from "http";
import { db } from "./db";
import { analyses, comments, insertAnalysisSchema } from "@shared/schema";
import { eq, desc } from "drizzle-orm";
import OpenAI from "openai";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { storage } from "./storage";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication
  await setupAuth(app);

  // Get current user
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  // Get all analyses for current user
  app.get("/api/analyses", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userAnalyses = await db
        .select()
        .from(analyses)
        .where(eq(analyses.userId, userId))
        .orderBy(desc(analyses.createdAt));

      res.json(userAnalyses);
    } catch (error) {
      console.error("Error fetching analyses:", error);
      res.status(500).json({ error: "Failed to fetch analyses" });
    }
  });

  // Get single analysis
  app.get("/api/analyses/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const [analysis] = await db
        .select()
        .from(analyses)
        .where(eq(analyses.id, req.params.id));

      if (!analysis) {
        return res.status(404).json({ error: "Analysis not found" });
      }

      if (analysis.userId !== userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      res.json(analysis);
    } catch (error) {
      console.error("Error fetching analysis:", error);
      res.status(500).json({ error: "Failed to fetch analysis" });
    }
  });

  // Get comments for an analysis
  app.get("/api/analyses/:id/comments", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      // Verify ownership
      const [analysis] = await db
        .select()
        .from(analyses)
        .where(eq(analyses.id, req.params.id));

      if (!analysis) {
        return res.status(404).json({ error: "Analysis not found" });
      }

      if (analysis.userId !== userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      const analysisComments = await db
        .select()
        .from(comments)
        .where(eq(comments.analysisId, req.params.id))
        .orderBy(desc(comments.likes));

      res.json(analysisComments);
    } catch (error) {
      console.error("Error fetching comments:", error);
      res.status(500).json({ error: "Failed to fetch comments" });
    }
  });

  // Create new analysis
  app.post("/api/analyses", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertAnalysisSchema.parse(req.body);

      // Create analysis record
      const [newAnalysis] = await db
        .insert(analyses)
        .values({
          userId,
          url: validatedData.url,
          platform: validatedData.platform,
          status: "processing",
        })
        .returning();

      // Process analysis asynchronously
      processAnalysis(newAnalysis.id, validatedData.url, validatedData.platform).catch(
        (error) => {
          console.error("Error processing analysis:", error);
          // Update status to failed
          db.update(analyses)
            .set({ status: "failed" })
            .where(eq(analyses.id, newAnalysis.id))
            .catch(console.error);
        }
      );

      res.json(newAnalysis);
    } catch (error) {
      console.error("Error creating analysis:", error);
      if (error instanceof Error && error.message.includes("validation")) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: "Failed to create analysis" });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Process analysis with OpenAI
async function processAnalysis(analysisId: string, url: string, platform: string) {
  try {
    // Generate mock comments for MVP (in production, this would scrape real data)
    const mockComments = await generateMockComments(url, platform);

    // Analyze sentiment with OpenAI
    const sentimentResults = await analyzeSentimentWithAI(mockComments);

    // Calculate statistics
    let positiveCount = 0;
    let neutralCount = 0;
    let negativeCount = 0;

    const commentsToInsert = mockComments.map((comment, index) => {
      const sentiment = sentimentResults[index];
      if (sentiment === "positive") positiveCount++;
      else if (sentiment === "neutral") neutralCount++;
      else negativeCount++;

      return {
        analysisId,
        author: comment.author,
        text: comment.text,
        sentiment,
        sentimentScore: sentiment === "positive" ? 5 : sentiment === "neutral" ? 3 : 1,
        likes: comment.likes,
      };
    });

    // Insert comments
    await db.insert(comments).values(commentsToInsert);

    // Generate summary with OpenAI
    const summary = await generateSummaryWithAI(mockComments, sentimentResults);

    // Extract key themes
    const keyThemes = await extractKeyThemesWithAI(mockComments);

    // Update analysis
    await db
      .update(analyses)
      .set({
        status: "completed",
        totalComments: mockComments.length,
        positiveCount,
        neutralCount,
        negativeCount,
        summary,
        keyThemes,
        title: extractTitle(url, platform),
        completedAt: new Date(),
      })
      .where(eq(analyses.id, analysisId));

    console.log(`Analysis ${analysisId} completed successfully`);
  } catch (error) {
    console.error(`Error processing analysis ${analysisId}:`, error);
    throw error;
  }
}

// Generate mock comments for MVP with pre-determined sentiments
function generateMockComments(url: string, platform: string) {
  const commentTemplates = [
    { text: "This is amazing! Love the content quality and presentation.", expectedSentiment: "positive", author: "Sarah M." },
    { text: "Great work! Very informative and well-researched.", expectedSentiment: "positive", author: "James K." },
    { text: "I learned so much from this. Thank you for sharing!", expectedSentiment: "positive", author: "Emily R." },
    { text: "This is okay, nothing special but not bad either.", expectedSentiment: "neutral", author: "Mike D." },
    { text: "Interesting perspective, but I have some concerns about the approach.", expectedSentiment: "neutral", author: "Lisa P." },
    { text: "This could be improved. Missing some important details.", expectedSentiment: "negative", author: "David L." },
    { text: "Not what I expected. Disappointed with the quality.", expectedSentiment: "negative", author: "Anna S." },
    { text: "Excellent explanation! This really cleared things up for me.", expectedSentiment: "positive", author: "Tom W." },
    { text: "Good content but the pacing could be better.", expectedSentiment: "neutral", author: "Rachel B." },
    { text: "Fantastic! Will definitely recommend to my friends.", expectedSentiment: "positive", author: "Chris H." },
    { text: "This is exactly what I was looking for. Super helpful!", expectedSentiment: "positive", author: "Jennifer T." },
    { text: "Meh, it's average. Nothing groundbreaking here.", expectedSentiment: "neutral", author: "Kevin N." },
    { text: "Brilliant insights! Changed my perspective completely.", expectedSentiment: "positive", author: "Michelle A." },
    { text: "Not impressed. Expected better based on the description.", expectedSentiment: "negative", author: "Robert F." },
    { text: "Pretty good overall, though some parts could be clearer.", expectedSentiment: "neutral", author: "Amanda C." },
  ];

  return commentTemplates.map((template, index) => ({
    ...template,
    likes: Math.floor(Math.random() * 100),
  }));
}

// Analyze sentiment using OpenAI (with fallback to expected sentiments)
async function analyzeSentimentWithAI(comments: Array<{ text: string; expectedSentiment?: string }>) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a sentiment analysis expert. Classify each comment as 'positive', 'neutral', or 'negative'. Return a JSON object with a 'sentiments' array containing the classifications in the same order as the input.",
        },
        {
          role: "user",
          content: `Analyze the sentiment of these comments:\n\n${comments
            .map((c, i) => `${i + 1}. ${c.text}`)
            .join("\n")}`,
        },
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    if (result.sentiments && Array.isArray(result.sentiments)) {
      return result.sentiments;
    }
    throw new Error("Invalid response format from OpenAI");
  } catch (error) {
    console.error("Error analyzing sentiment with OpenAI, using fallback:", error);
    // Fallback: use expected sentiments from mock data
    return comments.map(c => c.expectedSentiment || "neutral");
  }
}

// Generate summary using OpenAI (with better fallback)
async function generateSummaryWithAI(
  comments: Array<{ text: string }>,
  sentiments: string[]
) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert at analyzing audience feedback. Create a concise 2-3 sentence summary of the overall sentiment and key takeaways from these comments.",
        },
        {
          role: "user",
          content: `Summarize these comments:\n\n${comments
            .map((c, i) => `[${sentiments[i]}] ${c.text}`)
            .join("\n")}`,
        },
      ],
    });

    return response.choices[0].message.content || generateFallbackSummary(sentiments);
  } catch (error) {
    console.error("Error generating summary with OpenAI, using fallback:", error);
    return generateFallbackSummary(sentiments);
  }
}

// Fallback summary generator
function generateFallbackSummary(sentiments: string[]): string {
  const positive = sentiments.filter(s => s === "positive").length;
  const neutral = sentiments.filter(s => s === "neutral").length;
  const negative = sentiments.filter(s => s === "negative").length;
  const total = sentiments.length;
  
  const posPercent = Math.round((positive / total) * 100);
  const negPercent = Math.round((negative / total) * 100);
  
  if (posPercent > 60) {
    return `The audience response is overwhelmingly positive (${posPercent}% positive sentiment). Comments highlight appreciation for the content quality and presentation. This content resonates well with the target audience.`;
  } else if (negPercent > 40) {
    return `The feedback shows significant concerns (${negPercent}% negative sentiment). Several commenters expressed disappointment with aspects of the content. Consider addressing the raised issues in future iterations.`;
  } else {
    return `The audience feedback is mixed, with ${posPercent}% positive, ${negPercent}% negative, and the remainder neutral. While some viewers appreciate the content, there's room for improvement based on the varied reactions.`;
  }
}

// Extract key themes using OpenAI (with better fallback)
async function extractKeyThemesWithAI(comments: Array<{ text: string }>) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Extract 3-5 key themes or topics from these comments. Return only a JSON object with a 'themes' array of strings.",
        },
        {
          role: "user",
          content: `Extract key themes from these comments:\n\n${comments
            .map((c) => c.text)
            .join("\n")}`,
        },
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    if (result.themes && Array.isArray(result.themes)) {
      return result.themes;
    }
    throw new Error("Invalid themes format");
  } catch (error) {
    console.error("Error extracting themes with OpenAI, using fallback:", error);
    return ["Content Quality", "User Experience", "Presentation", "Value Proposition"];
  }
}

// Extract title from URL
function extractTitle(url: string, platform: string): string {
  if (platform === "youtube") {
    return "YouTube Video Analysis";
  } else if (platform === "instagram") {
    return "Instagram Post Analysis";
  } else {
    try {
      const urlObj = new URL(url);
      return `${urlObj.hostname} Analysis`;
    } catch {
      return "Blog Post Analysis";
    }
  }
}
