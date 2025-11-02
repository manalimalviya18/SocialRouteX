import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";
import testimonial1 from "@assets/generated_images/testimonial_asian_woman_entrepreneur_7166c72f.png";
import testimonial2 from "@assets/generated_images/testimonial_black_man_creator_27c9d851.png";
import testimonial3 from "@assets/generated_images/testimonial_latina_businesswoman_85290a67.png";
import testimonial4 from "@assets/generated_images/testimonial_middle_eastern_entrepreneur_e9445b84.png";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Content Creator",
    image: testimonial1,
    quote: "SocialRouteX gave me the clarity I needed. The roadmap was so detailed and actionable.",
    result: "Grew from 500 to 10K followers in 60 days"
  },
  {
    name: "Marcus Johnson",
    role: "Small Business Owner",
    image: testimonial2,
    quote: "Finally, a strategy that actually works for my business. The monetization section alone was worth it.",
    result: "3x revenue in first quarter"
  },
  {
    name: "Sofia Rodriguez",
    role: "Solopreneur",
    image: testimonial3,
    quote: "I was overwhelmed trying to grow on multiple platforms. This roadmap simplified everything.",
    result: "5K new email subscribers"
  },
  {
    name: "Ahmed Hassan",
    role: "Startup Founder",
    image: testimonial4,
    quote: "The AI-powered insights were incredibly relevant to my niche. Best investment I've made.",
    result: "50K views on first viral video"
  }
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Success Stories
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-serif">
            See how creators and entrepreneurs are growing with SocialRouteX
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-testimonial-${index}`}>
              <CardContent className="p-6 md:p-8">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-lg mb-6 font-serif leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold" data-testid={`text-name-${index}`}>{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-primary" data-testid={`text-result-${index}`}>
                    {testimonial.result}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
