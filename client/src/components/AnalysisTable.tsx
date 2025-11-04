import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Youtube, Globe, ExternalLink, Loader2, CheckCircle2, XCircle, Clock } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { Analysis } from "@shared/schema";
import { Link } from "wouter";

interface AnalysisTableProps {
  analyses: Analysis[];
  isLoading?: boolean;
}

function getPlatformIcon(platform: string) {
  switch (platform) {
    case "youtube":
      return <Youtube className="w-4 h-4 text-red-600" />;
    case "instagram":
      return <SiInstagram className="w-4 h-4 text-pink-600" />;
    default:
      return <Globe className="w-4 h-4 text-blue-600" />;
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case "completed":
      return (
        <Badge variant="default" className="gap-1 bg-green-100 text-green-800 border-green-200">
          <CheckCircle2 className="w-3 h-3" />
          Completed
        </Badge>
      );
    case "processing":
      return (
        <Badge variant="default" className="gap-1 bg-blue-100 text-blue-800 border-blue-200">
          <Loader2 className="w-3 h-3 animate-spin" />
          Processing
        </Badge>
      );
    case "failed":
      return (
        <Badge variant="destructive" className="gap-1">
          <XCircle className="w-3 h-3" />
          Failed
        </Badge>
      );
    default:
      return (
        <Badge variant="secondary" className="gap-1">
          <Clock className="w-3 h-3" />
          Pending
        </Badge>
      );
  }
}

function formatDate(date: Date | string | null) {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function AnalysisTable({ analyses, isLoading }: AnalysisTableProps) {
  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
        </div>
      </Card>
    );
  }

  if (analyses.length === 0) {
    return (
      <Card className="p-6">
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-2">No analyses yet</p>
          <p className="text-sm text-muted-foreground">
            Start by analyzing a URL to see your results here
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-base font-semibold mb-4">Recent Analyses</h3>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>URL</TableHead>
            <TableHead>Platform</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Comments</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {analyses.map((analysis) => (
            <TableRow key={analysis.id} data-testid={`analysis-row-${analysis.id}`}>
              <TableCell className="max-w-xs">
                <div className="flex items-center gap-2">
                  {getPlatformIcon(analysis.platform)}
                  <a
                    href={analysis.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm truncate hover:underline font-mono"
                  >
                    {analysis.title || analysis.url}
                  </a>
                </div>
              </TableCell>
              <TableCell>
                <span className="text-sm capitalize">{analysis.platform}</span>
              </TableCell>
              <TableCell>{getStatusBadge(analysis.status)}</TableCell>
              <TableCell>
                <span className="text-sm font-medium">{analysis.totalComments}</span>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {formatDate(analysis.createdAt)}
              </TableCell>
              <TableCell className="text-right">
                {analysis.status === "completed" && (
                  <Link href={`/analysis/${analysis.id}`}>
                    <Button size="sm" variant="ghost" data-testid={`button-view-${analysis.id}`}>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View
                    </Button>
                  </Link>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
