import { useQuery } from "@tanstack/react-query";
import { Analysis, Comment } from "@shared/schema";
import { useParams, Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Youtube, Globe, ExternalLink, ThumbsUp, MessageSquare } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { SentimentChart } from "@/components/SentimentChart";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

function getPlatformIcon(platform: string) {
  switch (platform) {
    case "youtube":
      return <Youtube className="w-5 h-5 text-red-600" />;
    case "instagram":
      return <SiInstagram className="w-5 h-5 text-pink-600" />;
    default:
      return <Globe className="w-5 h-5 text-blue-600" />;
  }
}

function getSentimentBadge(sentiment: string) {
  switch (sentiment) {
    case "positive":
      return <Badge className="bg-green-100 text-green-800 border-green-200">Positive</Badge>;
    case "negative":
      return <Badge className="bg-red-100 text-red-800 border-red-200">Negative</Badge>;
    default:
      return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Neutral</Badge>;
  }
}

export default function AnalysisDetail() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  const { data: analysis, isLoading: analysisLoading } = useQuery<Analysis>({
    queryKey: ["/api/analyses", id],
    enabled: isAuthenticated && !!id,
  });

  const { data: comments, isLoading: commentsLoading } = useQuery<Comment[]>({
    queryKey: ["/api/analyses", id, "comments"],
    enabled: isAuthenticated && !!id,
  });

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, authLoading, toast]);

  if (analysisLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-pulse text-muted-foreground">Loading analysis...</div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="space-y-6">
        <Link href="/analyses">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Analyses
          </Button>
        </Link>
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">Analysis not found</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Dashboard</Link>
        <span>/</span>
        <Link href="/analyses" className="hover:text-foreground">Analyses</Link>
        <span>/</span>
        <span className="text-foreground">Analysis Details</span>
      </div>

      {/* Back Button */}
      <Link href="/analyses">
        <Button variant="ghost" size="sm" data-testid="button-back">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Analyses
        </Button>
      </Link>

      {/* Header Card */}
      <Card className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            {getPlatformIcon(analysis.platform)}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-semibold mb-2" data-testid="analysis-title">
              {analysis.title || "Analysis"}
            </h1>
            <a
              href={analysis.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline flex items-center gap-1 font-mono mb-4"
            >
              {analysis.url}
              <ExternalLink className="w-3 h-3" />
            </a>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Platform: <span className="capitalize font-medium">{analysis.platform}</span></span>
              <span>•</span>
              <span>Created: {new Date(analysis.createdAt!).toLocaleDateString()}</span>
              {analysis.completedAt && (
                <>
                  <span>•</span>
                  <span>Completed: {new Date(analysis.completedAt).toLocaleDateString()}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">Total Comments</span>
          </div>
          <p className="text-3xl font-bold" data-testid="total-comments">{analysis.totalComments}</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <ThumbsUp className="w-5 h-5 text-green-600" />
            <span className="text-sm text-muted-foreground">Positive</span>
          </div>
          <p className="text-3xl font-bold text-green-600" data-testid="positive-count">{analysis.positiveCount}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {analysis.totalComments! > 0 
              ? Math.round((analysis.positiveCount! / analysis.totalComments!) * 100) 
              : 0}% of total
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <MessageSquare className="w-5 h-5 text-red-600" />
            <span className="text-sm text-muted-foreground">Negative</span>
          </div>
          <p className="text-3xl font-bold text-red-600" data-testid="negative-count">{analysis.negativeCount}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {analysis.totalComments! > 0 
              ? Math.round((analysis.negativeCount! / analysis.totalComments!) * 100) 
              : 0}% of total
          </p>
        </Card>
      </div>

      {/* Sentiment and Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SentimentChart
          positive={analysis.positiveCount || 0}
          neutral={analysis.neutralCount || 0}
          negative={analysis.negativeCount || 0}
        />

        <Card className="p-6">
          <h3 className="text-base font-semibold mb-4">AI Summary</h3>
          {analysis.summary ? (
            <div className="prose prose-sm max-w-none">
              <p className="text-sm text-foreground leading-relaxed" data-testid="analysis-summary">
                {analysis.summary}
              </p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No summary available</p>
          )}

          {analysis.keyThemes && analysis.keyThemes.length > 0 && (
            <div className="mt-4">
              <h4 className="text-sm font-medium mb-2">Key Themes</h4>
              <div className="flex flex-wrap gap-2">
                {analysis.keyThemes.map((theme, i) => (
                  <Badge key={i} variant="secondary">{theme}</Badge>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Comments Table */}
      <Card className="p-6">
        <h3 className="text-base font-semibold mb-4">Comments ({comments?.length || 0})</h3>
        
        {commentsLoading ? (
          <div className="py-12 text-center text-muted-foreground">Loading comments...</div>
        ) : comments && comments.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Author</TableHead>
                <TableHead>Comment</TableHead>
                <TableHead>Sentiment</TableHead>
                <TableHead className="text-right">Likes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {comments.map((comment) => (
                <TableRow key={comment.id} data-testid={`comment-${comment.id}`}>
                  <TableCell className="font-medium">{comment.author || "Anonymous"}</TableCell>
                  <TableCell className="max-w-md">
                    <p className="text-sm line-clamp-2">{comment.text}</p>
                  </TableCell>
                  <TableCell>{getSentimentBadge(comment.sentiment)}</TableCell>
                  <TableCell className="text-right">{comment.likes || 0}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="py-12 text-center text-muted-foreground">No comments found</div>
        )}
      </Card>
    </div>
  );
}
