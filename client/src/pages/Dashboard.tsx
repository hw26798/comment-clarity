import { useQuery } from "@tanstack/react-query";
import { Analysis } from "@shared/schema";
import { MetricCard } from "@/components/MetricCard";
import { SentimentChart } from "@/components/SentimentChart";
import { AnalysisTable } from "@/components/AnalysisTable";
import { AnalyzeUrlForm } from "@/components/AnalyzeUrlForm";
import { MessageSquare, BarChart3, TrendingUp, FileText } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  const { data: analyses, isLoading } = useQuery<Analysis[]>({
    queryKey: ["/api/analyses"],
    enabled: isAuthenticated,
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

  const completedAnalyses = analyses?.filter(a => a.status === "completed") || [];
  
  const totalComments = completedAnalyses.reduce((sum, a) => sum + (a.totalComments || 0), 0);
  const totalPositive = completedAnalyses.reduce((sum, a) => sum + (a.positiveCount || 0), 0);
  const totalNeutral = completedAnalyses.reduce((sum, a) => sum + (a.neutralCount || 0), 0);
  const totalNegative = completedAnalyses.reduce((sum, a) => sum + (a.negativeCount || 0), 0);
  
  const avgSentiment = totalComments > 0 
    ? Math.round((totalPositive / totalComments) * 100) 
    : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your comment analysis insights
        </p>
      </div>

      {/* Analyze URL Form */}
      <AnalyzeUrlForm />

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Comments"
          value={totalComments.toLocaleString()}
          icon={MessageSquare}
          description="Across all analyses"
        />
        <MetricCard
          title="Avg Sentiment"
          value={`${avgSentiment}%`}
          icon={BarChart3}
          description="Positive sentiment rate"
        />
        <MetricCard
          title="Analyses"
          value={analyses?.length || 0}
          icon={FileText}
          description="Total analyses created"
        />
        <MetricCard
          title="Completed"
          value={completedAnalyses.length}
          icon={TrendingUp}
          description="Successfully processed"
        />
      </div>

      {/* Sentiment Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SentimentChart
          positive={totalPositive}
          neutral={totalNeutral}
          negative={totalNegative}
        />
        
        <div className="space-y-4">
          <div className="p-6 border rounded-lg">
            <h3 className="text-base font-semibold mb-4">Sentiment Breakdown</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Positive</span>
                <span className="text-sm font-medium text-green-600">
                  {totalPositive} ({totalComments > 0 ? Math.round((totalPositive / totalComments) * 100) : 0}%)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Neutral</span>
                <span className="text-sm font-medium text-yellow-600">
                  {totalNeutral} ({totalComments > 0 ? Math.round((totalNeutral / totalComments) * 100) : 0}%)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Negative</span>
                <span className="text-sm font-medium text-red-600">
                  {totalNegative} ({totalComments > 0 ? Math.round((totalNegative / totalComments) * 100) : 0}%)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Analyses Table */}
      <AnalysisTable analyses={analyses || []} isLoading={isLoading} />
    </div>
  );
}
