import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import RoadmapForm from "@/components/RoadmapForm";
import RoadmapDisplay from "@/components/RoadmapDisplay";
import type { RoadmapRequest } from "@shared/schema";

type View = "home" | "form" | "roadmap";

function App() {
  const [view, setView] = useState<View>("home");
  const [roadmap, setRoadmap] = useState<string>("");

  const handleGetStarted = () => {
    setView("form");
  };

  const handleFormSubmit = (data: RoadmapRequest) => {
    console.log("Form submitted:", data);
    const mockRoadmap = `# 🧩 Executive Summary

## Brand Overview
**${data.business_name}** is positioned to transform social media growth for ${data.target_audience}.

## Key Objectives
- ${data.goal}
- Build presence on ${data.platforms.join(", ")}
- Leverage ${data.budget} budget effectively

## Expected Outcomes (30-90 Days)
- **30 Days**: Establish consistent content rhythm, initial follower growth
- **60 Days**: First viral content, engagement spike
- **90 Days**: Measurable ROI, sustainable growth system

---

# 🎯 Brand Blueprint

## Target Audience Insights
Your audience: ${data.target_audience}

## Brand Voice & Personality
**${data.brand_voice.charAt(0).toUpperCase() + data.brand_voice.slice(1)}** - Authentic, engaging, and results-driven.

## Positioning Statement
"${data.business_name} helps ${data.target_audience} achieve ${data.goal} through proven social media strategies."

## Key Value Propositions
1. ${data.product_description}
2. Tailored for ${data.launch_stage} stage
3. Designed for ${data.content_strength} creators
4. Optimized for ${data.daily_time_commitment} daily commitment

---

# 📅 30-Day Content Strategy

${data.platforms.map(platform => `
## ${platform} Strategy
**Week 1-2**: Foundation building
- Educational content about your niche
- Behind-the-scenes of your process
- Value-packed tips

**Week 3-4**: Engagement & growth
- User-generated content campaigns
- Interactive posts (polls, Q&A)
- Collaboration content
`).join('\n')}

## Posting Frequency
Optimized for ${data.daily_time_commitment} daily:
${data.platforms.map(platform => `- ${platform}: 3-5x/week`).join('\n')}

## Hashtag Strategy
Mix of broad reach and niche-specific tags relevant to ${data.target_audience}.

---

# 🚀 Growth Strategy (Organic + Paid)

## Organic Growth Roadmap
1. **Community Engagement**: 30-60 min daily interacting with your target audience
2. **Content Consistency**: Post at optimal times for your audience
3. **Collaboration**: Partner with 2-3 creators monthly
4. **User-Generated Content**: Encourage followers to create content

## Paid Strategy (${data.budget} budget)
${data.budget === 'low' ? `
- Focus on organic growth first
- Allocate $100-200/month for boosting top posts
- Test small ad campaigns ($50 each)
` : data.budget === 'medium' ? `
- Platform ads: $500-800/month split across ${data.platforms.join(", ")}
- Influencer collaborations: $300-500/month
- Retargeting campaigns: $200/month
` : `
- Comprehensive ad campaigns: $1500+/month
- Premium influencer partnerships: $500-1000/month
- Advanced retargeting & lookalike audiences: $500/month
- Professional content production: Budget remaining
`}

---

# 💰 Conversion Plan

## Lead Magnet Ideas
1. Free downloadable resource related to ${data.product_description}
2. Mini-course or email series
3. Exclusive community access
4. Template or toolkit

## Funnel Structure
1. **Social Post** → Engaging content that provides value
2. **Landing Page** → Clear offer with compelling copy
3. **Lead Magnet** → Immediate value delivery
4. **Email Nurture** → 5-7 email sequence
5. **Product Offer** → Aligned with ${data.goal}

## Call-to-Action Frameworks
- "Get your free [resource] now"
- "Join [number] others who are achieving [benefit]"
- "Limited spots available for [offer]"

## Tools & Automation
- Email: ConvertKit or Mailchimp
- Landing Pages: Carrd or Leadpages
- Analytics: Google Analytics + platform insights

---

# 📈 Success Metrics

## KPIs to Track Weekly
- **Reach**: How many people see your content
- **Engagement Rate**: Likes, comments, shares, saves
- **Follower Growth**: Net new followers
- **Click-Through Rate**: Link clicks to website
- **Conversion Rate**: Leads and sales
- **ROI**: Revenue vs. ad spend

## Recommended Tools
- **Free**: Platform native analytics, Google Analytics
- **Paid**: Later, Metricool, or Hootsuite Analytics

## Success Benchmarks (90 days)
Based on ${data.content_strength} level:
${data.content_strength === 'beginner' ? `
- 1,000-2,000 new followers
- 2-4% engagement rate
- 50-100 email subscribers
` : data.content_strength === 'intermediate' ? `
- 3,000-5,000 new followers
- 4-6% engagement rate
- 200-500 email subscribers
` : `
- 5,000-10,000 new followers
- 6-10% engagement rate
- 500-1,000 email subscribers
`}

---

# 🧠 Recommended Tools & AI Resources

## Design
- **Canva Pro**: Templates for all platforms ($12.99/mo)
- **Adobe Express**: Advanced design tools

## Captions & Writing
- **ChatGPT**: Content ideas and caption writing
- **Copy.ai**: Social media copy generation
- **Grammarly**: Proofreading and tone

## Scheduling
- **Later**: Visual planning + analytics ($25/mo)
- **Buffer**: Multi-platform scheduling ($6/mo per channel)
- **Metricool**: All-in-one management ($18/mo)

## Analytics
- **Google Analytics**: Website traffic (Free)
- **Sprout Social**: Advanced insights ($249/mo)
- Platform native tools

## ${data.platforms.join(", ")} Specific Tools
${data.platforms.map(platform => {
  if (platform === 'Instagram') return '- Planoly for Instagram grid planning\n- Later for Instagram Stories scheduling';
  if (platform === 'YouTube') return '- TubeBuddy for SEO optimization\n- VidIQ for analytics';
  if (platform === 'Pinterest') return '- Tailwind for Pinterest scheduling\n- Canva for pin design';
  if (platform === 'TikTok') return '- CapCut for video editing\n- TikTok Creator Marketplace';
  return `- Platform-specific tools for ${platform}`;
}).join('\n')}

---

# 🔮 Long-Term Scaling Plan (90 Days +)

## Months 4-6: Authority Building
- Launch signature content series
- Speak at virtual events or podcasts
- Publish thought leadership articles
- Build email list to 5,000+

## Months 7-12: Expansion
- Introduce new content formats (video, podcasts, courses)
- Expand to additional platforms strategically
- Launch affiliate or referral program
- Consider brand partnerships and sponsorships

## When to Scale Paid Ads
- Once you have proven content that converts
- When organic reach plateaus
- After testing different ad formats
- With clear ROI metrics established

## Collaboration Strategy
- Start: Micro-influencers (1K-10K followers)
- Growth: Mid-tier creators (10K-100K)
- Established: Brand partnerships and sponsorships

---

# ✅ Daily & Weekly Action Checklist

## Daily Tasks (${data.daily_time_commitment})
- [ ] Create/schedule 1 piece of content (30-45 min)
- [ ] Engage with 20-30 accounts in your niche (15-20 min)
- [ ] Respond to all comments and DMs (10-15 min)
- [ ] Share relevant content to Stories/feed (5-10 min)
- [ ] Review analytics for yesterday's post (5 min)

## Weekly Tasks
- [ ] Content planning for next week (1 hour)
- [ ] Batch create 5-7 posts (2-3 hours)
- [ ] Analyze weekly performance metrics (30 min)
- [ ] Engage in relevant communities/groups (30 min)
- [ ] Research trending topics in your niche (30 min)
- [ ] Schedule all posts for the week (20 min)

## Monthly Tasks
- [ ] Deep dive into all analytics (2 hours)
- [ ] Adjust strategy based on data (1 hour)
- [ ] Plan next month's content themes (2 hours)
- [ ] Reach out to 3-5 potential collaborators (1 hour)
- [ ] Update lead magnets or offers (1-2 hours)
- [ ] Review competitor strategies (1 hour)

---

# 💬 Motivational Message

"${data.business_name}, your journey starts today. Every successful ${data.target_audience} brand began with a single post and a vision. You have the strategy, the tools, and the roadmap. Now it's time to execute with confidence. Remember: consistency beats perfection. Your audience is out there waiting to discover the value you bring. Let's turn your social media presence into a growth engine! 🚀✨"`;

    setRoadmap(mockRoadmap);
    setView("roadmap");
  };

  const handleBackToHome = () => {
    setView("home");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {view === "home" && <Home onGetStarted={handleGetStarted} />}
        {view === "form" && <RoadmapForm onSubmit={handleFormSubmit} />}
        {view === "roadmap" && <RoadmapDisplay roadmap={roadmap} onBackToHome={handleBackToHome} />}
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
