import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { roadmapRequestSchema, type RoadmapRequest } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { SiInstagram, SiYoutube, SiPinterest, SiTiktok, SiLinkedin, SiX } from "react-icons/si";

interface RoadmapFormProps {
  onSubmit: (data: RoadmapRequest) => void;
  isGenerating?: boolean;
}

const platforms = [
  { value: "Instagram", label: "Instagram", icon: SiInstagram },
  { value: "YouTube", label: "YouTube", icon: SiYoutube },
  { value: "Pinterest", label: "Pinterest", icon: SiPinterest },
  { value: "TikTok", label: "TikTok", icon: SiTiktok },
  { value: "LinkedIn", label: "LinkedIn", icon: SiLinkedin },
  { value: "X/Twitter", label: "X/Twitter", icon: SiX },
];

const budgetOptions = [
  { value: "low", label: "Low", description: "Under $500/month" },
  { value: "medium", label: "Medium", description: "$500-2000/month" },
  { value: "high", label: "High", description: "Over $2000/month" },
];

const contentStrengthOptions = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const brandVoiceOptions = [
  { value: "professional", label: "Professional" },
  { value: "friendly", label: "Friendly" },
  { value: "casual", label: "Casual" },
  { value: "inspiring", label: "Inspiring" },
  { value: "authoritative", label: "Authoritative" },
];

const launchStageOptions = [
  { value: "pre-launch", label: "Pre-launch" },
  { value: "just-launched", label: "Just Launched" },
  { value: "growing", label: "Growing" },
  { value: "established", label: "Established" },
];

export default function RoadmapForm({ onSubmit, isGenerating = false }: RoadmapFormProps) {
  const [step, setStep] = useState(1);

  const form = useForm<RoadmapRequest>({
    resolver: zodResolver(roadmapRequestSchema),
    defaultValues: {
      business_name: "",
      product_description: "",
      target_audience: "",
      goal: "",
      platforms: [],
      budget: "medium",
      daily_time_commitment: "",
      content_strength: "intermediate",
      brand_voice: "friendly",
      launch_stage: "pre-launch",
    },
  });

  const handleSubmit = form.handleSubmit((data) => {
    onSubmit(data);
  });

  const nextStep = async () => {
    const fieldsToValidate = step === 1 
      ? ["business_name", "product_description", "target_audience", "goal"]
      : step === 2
      ? ["platforms", "budget", "daily_time_commitment"]
      : ["content_strength", "brand_voice", "launch_stage"];
    
    const isValid = await form.trigger(fieldsToValidate as any);
    if (isValid) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const togglePlatform = (platform: string) => {
    const current = form.getValues("platforms");
    if (current.includes(platform)) {
      form.setValue("platforms", current.filter(p => p !== platform));
    } else {
      form.setValue("platforms", [...current, platform]);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Create Your Roadmap</h1>
          <div className="flex justify-center gap-2 mb-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 w-20 rounded-full transition-colors ${
                  s <= step ? "bg-primary" : "bg-muted"
                }`}
                data-testid={`progress-${s}`}
              />
            ))}
          </div>
          <p className="text-muted-foreground font-serif">
            Step {step} of 3
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && "Business Basics"}
              {step === 2 && "Goals & Resources"}
              {step === 3 && "Brand Details"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={handleSubmit} className="space-y-6">
                {step === 1 && (
                  <>
                    <FormField
                      control={form.control}
                      name="business_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business Name</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., SocialRouteX" data-testid="input-business-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="product_description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Product/Service Description</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              placeholder="Describe what you offer..."
                              className="min-h-24"
                              data-testid="input-product-description"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="target_audience"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Target Audience</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              placeholder="e.g., content creators, small businesses, solopreneurs"
                              data-testid="input-target-audience"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="goal"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Primary Goal</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              placeholder="e.g., followers and sales"
                              data-testid="input-goal"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}

                {step === 2 && (
                  <>
                    <FormField
                      control={form.control}
                      name="platforms"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Social Media Platforms</FormLabel>
                          <FormControl>
                            <div className="flex flex-wrap gap-3">
                              {platforms.map((platform) => {
                                const Icon = platform.icon;
                                const isSelected = field.value.includes(platform.value);
                                return (
                                  <Badge
                                    key={platform.value}
                                    variant={isSelected ? "default" : "outline"}
                                    className="cursor-pointer px-4 py-2 hover-elevate active-elevate-2"
                                    onClick={() => togglePlatform(platform.value)}
                                    data-testid={`badge-platform-${platform.value.toLowerCase()}`}
                                  >
                                    <Icon className="h-4 w-4 mr-2" />
                                    {platform.label}
                                  </Badge>
                                );
                              })}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Marketing Budget</FormLabel>
                          <FormControl>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {budgetOptions.map((option) => (
                                <Card
                                  key={option.value}
                                  className={`cursor-pointer hover-elevate active-elevate-2 ${
                                    field.value === option.value ? "border-primary" : ""
                                  }`}
                                  onClick={() => field.onChange(option.value)}
                                  data-testid={`card-budget-${option.value}`}
                                >
                                  <CardContent className="p-4 text-center">
                                    <p className="font-semibold mb-1">{option.label}</p>
                                    <p className="text-sm text-muted-foreground">{option.description}</p>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="daily_time_commitment"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Daily Time Commitment</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              placeholder="e.g., 2 hours"
                              data-testid="input-time-commitment"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}

                {step === 3 && (
                  <>
                    <FormField
                      control={form.control}
                      name="content_strength"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Content Creation Experience</FormLabel>
                          <FormControl>
                            <div className="flex flex-wrap gap-3">
                              {contentStrengthOptions.map((option) => (
                                <Badge
                                  key={option.value}
                                  variant={field.value === option.value ? "default" : "outline"}
                                  className="cursor-pointer px-4 py-2 hover-elevate active-elevate-2"
                                  onClick={() => field.onChange(option.value)}
                                  data-testid={`badge-strength-${option.value}`}
                                >
                                  {option.label}
                                </Badge>
                              ))}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="brand_voice"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Brand Voice</FormLabel>
                          <FormControl>
                            <div className="flex flex-wrap gap-3">
                              {brandVoiceOptions.map((option) => (
                                <Badge
                                  key={option.value}
                                  variant={field.value === option.value ? "default" : "outline"}
                                  className="cursor-pointer px-4 py-2 hover-elevate active-elevate-2"
                                  onClick={() => field.onChange(option.value)}
                                  data-testid={`badge-voice-${option.value}`}
                                >
                                  {option.label}
                                </Badge>
                              ))}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="launch_stage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Launch Stage</FormLabel>
                          <FormControl>
                            <div className="grid grid-cols-2 gap-3">
                              {launchStageOptions.map((option) => (
                                <Badge
                                  key={option.value}
                                  variant={field.value === option.value ? "default" : "outline"}
                                  className="cursor-pointer px-4 py-2 hover-elevate active-elevate-2 justify-center"
                                  onClick={() => field.onChange(option.value)}
                                  data-testid={`badge-stage-${option.value}`}
                                >
                                  {option.label}
                                </Badge>
                              ))}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}

                <div className="flex justify-between pt-6">
                  {step > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      data-testid="button-previous"
                    >
                      <ChevronLeft className="h-4 w-4 mr-2" />
                      Previous
                    </Button>
                  )}
                  {step < 3 ? (
                    <Button
                      type="button"
                      onClick={nextStep}
                      className="ml-auto"
                      data-testid="button-next"
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={isGenerating}
                      className="ml-auto bg-primary text-primary-foreground border border-primary-border"
                      data-testid="button-generate"
                    >
                      {isGenerating ? (
                        <>Generating...</>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          Generate My Roadmap
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
