import RoadmapDisplay from '../RoadmapDisplay';

const mockRoadmap = `# 🧩 Executive Summary

## Brand Overview
**SocialRouteX** is an innovative AI-powered tool designed to revolutionize how creators and businesses approach social media growth.

## Key Objectives
- Build brand awareness across Instagram, YouTube, and Pinterest
- Grow engaged follower base by 500% in 90 days
- Convert followers into paying customers

## Expected Outcomes (30-90 Days)
- **30 Days**: 2,000 new followers, establish content rhythm
- **60 Days**: 5,000 followers, first viral content piece
- **90 Days**: 10,000+ followers, consistent sales pipeline

---

# 🎯 Brand Blueprint

## Target Audience Insights
Your ideal audience consists of:
- **Content Creators**: Ages 25-40, seeking growth strategies
- **Small Business Owners**: Digital-first mindset
- **Solopreneurs**: Time-constrained, results-driven

## Brand Voice & Personality
**Friendly, Approachable Expert** - You're the trusted friend who happens to be a social media wizard.

## Positioning Statement
"SocialRouteX transforms social media overwhelm into strategic clarity with AI-powered roadmaps that actually work."

## Key Value Propositions
1. Time-saving automation
2. Personalized strategies
3. Proven frameworks
4. Actionable daily steps

---

# 📅 30-Day Content Strategy

## Week 1: Foundation
**Instagram**:
- Post 1: Introduction to your tool (carousel)
- Post 2: Before/after success story
- Post 3: Educational tip about social media growth

**YouTube**:
- Video 1: "How We Help Creators Grow" (5 min)

**Pinterest**:
- 10 pins featuring social media tips

## Hashtag Strategy
Primary: #SocialMediaGrowth #CreatorTips #SmallBusinessMarketing
Niche: #SocialRouteX #AIMarketing #ContentStrategy

## Posting Frequency
- Instagram: 5x/week
- YouTube: 2x/week  
- Pinterest: Daily

---

# 🚀 Growth Strategy

## Organic Growth
1. Engage 50+ accounts daily in your niche
2. Collaborate with 3 micro-influencers
3. Create shareable content templates

## Paid Strategy
- Instagram ads: $300/month
- YouTube pre-roll: $200/month
- Retargeting: $100/month

---

# 💰 Conversion Plan

## Lead Magnet Ideas
- Free "Social Media Audit Checklist"
- 7-day email course

## Funnel Structure
1. Social post → Landing page
2. Lead magnet download
3. Email nurture sequence
4. Product offer

---

# 📈 Success Metrics

## Weekly KPIs
- Follower growth rate
- Engagement rate
- Website traffic
- Email signups
- Revenue

## Tools
- Google Analytics (free)
- Later (scheduling)
- ConvertKit (email)

---

# 🧠 Recommended Tools

- **Design**: Canva Pro
- **Scheduling**: Buffer
- **Analytics**: Metricool
- **AI Writing**: ChatGPT
- **Email**: ConvertKit

---

# 🔮 Long-Term Scaling Plan

After 90 days, focus on:
- Building email list to 10K
- Launching affiliate program
- Creating flagship course
- Speaking engagements

---

# ✅ Daily & Weekly Action Checklist

## Daily (30 min)
- [ ] Post to main platform
- [ ] Engage with 20 accounts
- [ ] Respond to comments

## Weekly
- [ ] Create 5 posts
- [ ] Analyze metrics
- [ ] Adjust strategy

## Monthly
- [ ] Review all KPIs
- [ ] Plan next month content
- [ ] Network with peers

---

# 💬 Motivational Message

"Every great brand started with a single post. Your roadmap is ready, your tools are here, and your audience is waiting. The only thing between you and social media success is consistent action. Let's make it happen! 🚀"`;

export default function RoadmapDisplayExample() {
  return (
    <RoadmapDisplay 
      roadmap={mockRoadmap}
      onBackToHome={() => console.log('Back to home clicked')}
    />
  );
}
