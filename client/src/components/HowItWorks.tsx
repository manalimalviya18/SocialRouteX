import { Card, CardContent } from "@/components/ui/card";
import { FileText, Sparkles, Rocket } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: FileText,
    title: "Share Your Details",
    description: "Tell us about your business, goals, and target audience in a simple form"
  },
  {
    number: "2",
    icon: Sparkles,
    title: "AI Generates Strategy",
    description: "Our AI creates a personalized 10-section roadmap in seconds"
  },
  {
    number: "3",
    icon: Rocket,
    title: "Execute & Grow",
    description: "Follow your custom action plan and watch your social media presence flourish"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-serif">
            Three simple steps to transform your social media presence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative" data-testid={`step-${index}`}>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-border" />
                )}
                <Card className="relative">
                  <CardContent className="p-6 md:p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">
                      {step.number}
                    </div>
                    <div className="mb-4">
                      <Icon className="h-8 w-8 mx-auto text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground font-serif leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
