import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/hero_creators_working_together_f0e86375.png";

interface HeroProps {
  onGetStarted: () => void;
}

export default function Hero({ onGetStarted }: HeroProps) {
  return (
    <div className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/50" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-20 text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
          Your Complete Social Media<br />Growth Roadmap in Minutes
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto font-serif">
          AI-powered strategy tailored to your business, audience, and goals
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="text-lg px-8 py-6 bg-primary text-primary-foreground border border-primary-border"
            data-testid="button-get-started-hero"
          >
            Create My Roadmap <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
        <p className="mt-8 text-white/80 text-sm">
          Join 10,000+ creators growing their brands
        </p>
      </div>
    </div>
  );
}
