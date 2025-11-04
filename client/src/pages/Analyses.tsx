import { useQuery } from "@tanstack/react-query";
import { Analysis } from "@shared/schema";
import { AnalysisTable } from "@/components/AnalysisTable";
import { AnalyzeUrlForm } from "@/components/AnalyzeUrlForm";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

export default function Analyses() {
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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold mb-2">All Analyses</h1>
        <p className="text-muted-foreground">
          View and manage all your comment analyses
        </p>
      </div>

      {/* Analyze URL Form */}
      <AnalyzeUrlForm />

      {/* Analyses Table */}
      <AnalysisTable analyses={analyses || []} isLoading={isLoading} />
    </div>
  );
}
