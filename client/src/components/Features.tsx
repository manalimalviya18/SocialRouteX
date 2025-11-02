import { Card, CardContent } from "@/components/ui/card";
import { Target, Calendar, ListChecks, DollarSign, TrendingUp, Sparkles } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "10-Section Roadmap",
    description: "Complete strategy covering brand, content, growth, and monetization"
  },
  {
    icon: Calendar,
    title: "Platform-Specific Strategy",
    description: "Tailored tactics for Instagram, YouTube, Pinterest, and more"
  },
  {
    icon: ListChecks,
    title: "Daily Action Plans",
    description: "Step-by-step checklists to execute your strategy efficiently"
  },
  {
    icon: DollarSign,
    title: "Monetization Tactics",
    description: "Convert followers into customers with proven conversion frameworks"
  },
  {
    icon: TrendingUp,
    title: "Growth Metrics",
    description: "Track KPIs and measure success with the right analytics tools"
  },
  {
    icon: Sparkles,
    title: "AI-Powered Insights",
    description: "Personalized recommendations based on your unique business goals"
  }
];

export default function Features() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to Grow
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-serif">
            A comprehensive roadmap that covers every aspect of your social media success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="hover-elevate" data-testid={`card-feature-${index}`}>
                <CardContent className="p-6 md:p-8">
                  <div className="mb-4">
                    <div className="inline-flex p-3 rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground font-serif leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
