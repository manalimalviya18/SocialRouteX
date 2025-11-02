import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import Home from "@/pages/Home";
import RoadmapForm from "@/components/RoadmapForm";
import RoadmapDisplay from "@/components/RoadmapDisplay";
import type { RoadmapRequest } from "@shared/schema";

type View = "home" | "form" | "roadmap";

function AppContent() {
  const [view, setView] = useState<View>("home");
  const [roadmap, setRoadmap] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGetStarted = () => {
    setView("form");
  };

  const handleFormSubmit = async (data: RoadmapRequest) => {
    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to generate roadmap");
      }

      const result = await response.json();
      setRoadmap(result.roadmap);
      setView("roadmap");
      
      toast({
        title: "Roadmap generated!",
        description: "Your personalized social media growth strategy is ready.",
      });
    } catch (error) {
      console.error("Error generating roadmap:", error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate roadmap. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBackToHome = () => {
    setView("home");
  };

  return (
    <>
      {view === "home" && <Home onGetStarted={handleGetStarted} />}
      {view === "form" && <RoadmapForm onSubmit={handleFormSubmit} isGenerating={isGenerating} />}
      {view === "roadmap" && <RoadmapDisplay roadmap={roadmap} onBackToHome={handleBackToHome} />}
      <Toaster />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
