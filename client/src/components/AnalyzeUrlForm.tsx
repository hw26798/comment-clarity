import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Youtube, Globe, Loader2 } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";

interface PlatformInfo {
  type: "youtube" | "instagram" | "blog" | null;
  icon: React.ReactNode;
}

function detectPlatform(url: string): PlatformInfo {
  const lowerUrl = url.toLowerCase();
  
  if (lowerUrl.includes("youtube.com") || lowerUrl.includes("youtu.be")) {
    return { type: "youtube", icon: <Youtube className="w-5 h-5 text-red-600" /> };
  }
  
  if (lowerUrl.includes("instagram.com")) {
    return { type: "instagram", icon: <SiInstagram className="w-5 h-5 text-pink-600" /> };
  }
  
  if (url.trim()) {
    return { type: "blog", icon: <Globe className="w-5 h-5 text-blue-600" /> };
  }
  
  return { type: null, icon: null };
}

export function AnalyzeUrlForm() {
  const [url, setUrl] = useState("");
  const platform = detectPlatform(url);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const analyzeMutation = useMutation({
    mutationFn: async (data: { url: string; platform: string }) => {
      return await apiRequest("POST", "/api/analyses", data);
    },
    onSuccess: () => {
      toast({
        title: "Analysis Started",
        description: "Your comment analysis is now processing. This may take a few moments.",
      });
      setUrl("");
      queryClient.invalidateQueries({ queryKey: ["/api/analyses"] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to start analysis. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      toast({
        title: "URL Required",
        description: "Please enter a valid URL to analyze.",
        variant: "destructive",
      });
      return;
    }

    if (!platform.type) {
      toast({
        title: "Invalid URL",
        description: "Please enter a valid YouTube, Instagram, or blog URL.",
        variant: "destructive",
      });
      return;
    }

    analyzeMutation.mutate({ url: url.trim(), platform: platform.type });
  };

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">Analyze New URL</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Input
            type="url"
            placeholder="Paste YouTube, Instagram, or blog URL..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="h-12 pr-12"
            data-testid="input-url"
          />
          {platform.icon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              {platform.icon}
            </div>
          )}
        </div>

        <Button
          type="submit"
          className="w-full h-12"
          disabled={analyzeMutation.isPending || !platform.type}
          data-testid="button-analyze"
        >
          {analyzeMutation.isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analyzing...
            </>
          ) : (
            "Analyze Comments"
          )}
        </Button>
      </form>
    </Card>
  );
}
