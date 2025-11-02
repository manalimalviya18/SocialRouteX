import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Download, Copy, Share2, Home } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useToast } from "@/hooks/use-toast";

interface RoadmapDisplayProps {
  roadmap: string;
  onBackToHome?: () => void;
}

const sections = [
  { id: 1, emoji: "🧩", title: "Executive Summary" },
  { id: 2, emoji: "🎯", title: "Brand Blueprint" },
  { id: 3, emoji: "📅", title: "30-Day Content Strategy" },
  { id: 4, emoji: "🚀", title: "Growth Strategy" },
  { id: 5, emoji: "💰", title: "Conversion Plan" },
  { id: 6, emoji: "📈", title: "Success Metrics" },
  { id: 7, emoji: "🧠", title: "Recommended Tools" },
  { id: 8, emoji: "🔮", title: "Long-Term Scaling Plan" },
  { id: 9, emoji: "✅", title: "Action Checklist" },
  { id: 10, emoji: "💬", title: "Motivational Message" },
];

export default function RoadmapDisplay({ roadmap, onBackToHome }: RoadmapDisplayProps) {
  const [activeSection, setActiveSection] = useState(1);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(roadmap);
    toast({
      title: "Copied to clipboard",
      description: "Your roadmap has been copied as Markdown",
    });
  };

  const handleDownload = () => {
    const blob = new Blob([roadmap], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "social-media-roadmap.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({
      title: "Downloaded",
      description: "Your roadmap has been downloaded as Markdown",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {onBackToHome && (
              <Button 
                variant="ghost" 
                size="icon"
                onClick={onBackToHome}
                data-testid="button-back-home"
              >
                <Home className="h-5 w-5" />
              </Button>
            )}
            <h1 className="text-xl md:text-2xl font-bold">Your Growth Roadmap</h1>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              data-testid="button-copy"
            >
              <Copy className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Copy</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              data-testid="button-download"
            >
              <Download className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Download</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              data-testid="button-share"
            >
              <Share2 className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Share</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <Card className="lg:sticky lg:top-24">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-4">Sections</h3>
                <nav className="space-y-1">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors hover-elevate ${
                        activeSection === section.id
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground"
                      }`}
                      data-testid={`nav-section-${section.id}`}
                    >
                      <span className="mr-2">{section.emoji}</span>
                      {section.title}
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </aside>

          <main className="flex-1 min-w-0">
            <Card>
              <CardContent className="p-6 md:p-8">
                <ScrollArea className="h-[calc(100vh-250px)]">
                  <article 
                    className="prose prose-lg max-w-none font-serif
                      prose-headings:font-sans prose-headings:font-bold
                      prose-h1:text-4xl prose-h1:mb-6 prose-h1:mt-8
                      prose-h2:text-3xl prose-h2:mb-4 prose-h2:mt-8
                      prose-h3:text-2xl prose-h3:mb-3 prose-h3:mt-6
                      prose-p:leading-relaxed prose-p:mb-4
                      prose-li:mb-2
                      prose-strong:font-semibold prose-strong:text-foreground
                      prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                      prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic
                      prose-code:bg-muted prose-code:px-1 prose-code:py-0.5 prose-code:rounded
                      dark:prose-invert"
                    data-testid="roadmap-content"
                  >
                    <ReactMarkdown>{roadmap}</ReactMarkdown>
                  </article>
                </ScrollArea>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </div>
  );
}
