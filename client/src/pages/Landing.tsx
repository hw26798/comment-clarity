import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BarChart3, MessageSquare, TrendingUp, Sparkles } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">CC</span>
            </div>
            <span className="font-semibold text-lg">Comment Clarity</span>
          </div>
          <a href="/api/login">
            <Button data-testid="button-login">Get Started</Button>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border bg-card mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">AI-Powered Analytics</span>
          </div>
          
          <h1 className="text-5xl font-bold mb-6">
            Understand Your Audience with{" "}
            <span className="text-primary">AI-Driven Insights</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8">
            Analyze comments and reviews from YouTube, Instagram, and blogs. 
            Get instant sentiment analysis, trending themes, and actionable summaries.
          </p>

          <div className="flex items-center justify-center gap-4">
            <a href="/api/login">
              <Button size="lg" className="h-12 px-8" data-testid="button-get-started">
                Get Started Free
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Multi-Platform Support</h3>
            <p className="text-sm text-muted-foreground">
              Analyze comments from YouTube videos, Instagram posts, and blog articles in one unified dashboard.
            </p>
          </Card>

          <Card className="p-6">
            <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Sentiment Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Automatically classify comments as positive, neutral, or negative using advanced AI models.
            </p>
          </Card>

          <Card className="p-6">
            <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Key Insights</h3>
            <p className="text-sm text-muted-foreground">
              Extract trending topics, common themes, and actionable insights from thousands of comments.
            </p>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-24">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2025 Comment Clarity. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
