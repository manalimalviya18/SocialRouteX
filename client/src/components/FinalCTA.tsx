import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";

interface FinalCTAProps {
  onGetStarted: () => void;
}

const features = [
  "Complete 10-section roadmap",
  "Platform-specific strategies",
  "Daily & weekly action plans",
  "Monetization frameworks",
  "Export as PDF or Markdown"
];

export default function FinalCTA({ onGetStarted }: FinalCTAProps) {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <Card className="overflow-hidden">
          <CardContent className="p-8 md:p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to Transform Your Social Media Presence?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 font-serif">
              Get your personalized growth roadmap in minutes
            </p>
            
            <div className="mb-8 flex flex-wrap gap-4 justify-center">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-2 text-sm"
                  data-testid={`feature-${index}`}
                >
                  <Check className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <Button 
              size="lg" 
              onClick={onGetStarted}
              className="text-lg px-8 py-6 bg-primary text-primary-foreground border border-primary-border"
              data-testid="button-get-started-cta"
            >
              Create My Roadmap Now
            </Button>

            <p className="mt-6 text-sm text-muted-foreground">
              Powered by Advanced AI
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
