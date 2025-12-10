# Lead Magnet Quiz Flow Design
## B2B Affiliate Marketing - Tech Stack Analysis & Recommendations

---

## Quiz Overview

**Total Questions:** 7 core questions + email/URL capture
**Estimated Time:** 2-3 minutes
**Progress Type:** Linear with visual progress bar (e.g., "Question 3 of 7")
**User Experience:** Conversational, benefit-focused, mobile-optimized

---

## Introduction Screen

### Headline
"Get Your Free Personalized Tech Stack Report"

### Subheadline
"Answer 7 quick questions about your business. We'll analyze your website and send you a custom report with tool recommendations, conversion tips, and growth strategies."

### Value Props (3 bullets)
- Discover which tools are slowing you down (and which ones you're missing)
- Get personalized recommendations based on your actual tech stack
- Receive actionable tips to improve conversions and revenue

### CTA Button
"Start My Free Analysis" → (Begins Question 1)

### Trust Elements
- "No credit card required"
- "Results in 5 minutes"
- Testimonial snippet or "Join 2,500+ business owners who've optimized their stack"

---

## Question Flow

### Question 1: Business Stage Qualifier
**Question Text:** "What best describes your current business stage?"

**Answer Options:**
- A) Just starting out (pre-launch or first 6 months)
- B) Early traction (launched, some customers, under $5k/month)
- C) Scaling up (consistent revenue, $5k-$25k/month)
- D) Established (mature business, $25k+/month)

**Why This Matters:**
- Determines recommendation sophistication level
- Early-stage needs differ dramatically from scaling businesses
- Budget sensitivity varies by stage
- Helps prioritize "must-have" vs "nice-to-have" tools

**Recommendation Mapping:**
- **A (Just Starting):** Focus on free/freemium tools, MVP stack, all-in-one solutions (e.g., Webflow, Carrd, ConvertKit's free tier). Emphasize simplicity and speed to launch.
- **B (Early Traction):** Balance of free + affordable paid tools, analytics setup, email marketing basics (e.g., Mailchimp, Google Analytics, basic CRM like HubSpot free).
- **C (Scaling):** Professional tools with better features, automation platforms, conversion optimization tools (e.g., ActiveCampaign, Zapier, Hotjar, landing page builders).
- **D (Established):** Enterprise-grade solutions, advanced analytics, robust CRM, marketing automation suites (e.g., HubSpot Pro, Salesforce, advanced SEO tools).

**Conditional Logic:** None (foundational question)

---

### Question 2: Primary Business Model
**Question Text:** "What's your primary business model?"

**Answer Options:**
- A) E-commerce (selling physical/digital products)
- B) Service-based (consulting, agency, freelancing)
- C) Content/Media (blog, YouTube, affiliate marketing)
- D) SaaS/Software (subscription-based software)
- E) Hybrid/Other

**Why This Matters:**
- Business model dictates tool category priorities
- Different models have different conversion funnels
- Helps filter recommendations to relevant categories only
- Determines which metrics to emphasize in the report

**Recommendation Mapping:**
- **A (E-commerce):** Shopify, WooCommerce, payment processors (Stripe), inventory tools, email automation for cart abandonment, product photo tools, shipping integrations.
- **B (Service-based):** Scheduling tools (Calendly), proposal software (PandaDoc), project management (Asana, ClickUp), invoicing (FreshBooks), CRM for client management.
- **C (Content/Media):** SEO tools (Ahrefs, SEMrush), content calendar tools, social scheduling (Buffer), affiliate link management, ad networks, newsletter platforms.
- **D (SaaS):** Customer onboarding tools, subscription billing (Stripe, Paddle), user analytics (Mixpanel), product analytics, customer support platforms (Intercom).
- **E (Hybrid):** Flexible stack with emphasis on integration capabilities, Zapier/Make recommendations.

**Conditional Logic:** Influences which tool categories appear in recommendations section

---

### Question 3: Primary Revenue Goal
**Question Text:** "What's your main revenue goal for the next 6 months?"

**Answer Options:**
- A) Make my first sale/client
- B) Reach consistent $5k-$10k/month
- C) Scale from $10k to $50k/month
- D) Optimize and grow beyond $50k/month

**Why This Matters:**
- Clarifies urgency and investment capacity
- Helps determine ROI threshold for tool recommendations
- Influences tone of recommendations (growth-focused vs optimization-focused)
- Determines whether to emphasize acquisition vs retention tools

**Recommendation Mapping:**
- **A (First Sale):** Low-cost validation tools, simple payment processing, basic landing page builders, lead magnets, email collection tools.
- **B (Consistent $5k-$10k):** Marketing automation, basic analytics, email sequences, simple CRM, conversion tracking.
- **C (Scaling $10k-$50k):** Advanced analytics, A/B testing tools, marketing attribution, paid ad tools, robust automation, team collaboration tools.
- **D (Optimizing $50k+):** Data warehouses, advanced attribution, customer data platforms, retention tools, LTV optimization, enterprise integrations.

**Conditional Logic:**
- If A selected → Emphasize "quick wins" and "free trials" in report
- If C or D → Include ROI calculators and integration capabilities in recommendations

---

### Question 4: Biggest Current Challenge
**Question Text:** "What's your biggest challenge right now?"

**Answer Options:**
- A) Getting more traffic/visibility
- B) Converting visitors into customers
- C) Managing operations/workflows efficiently
- D) Retaining and growing existing customers
- E) Understanding what's working (analytics/data)

**Why This Matters:**
- Most critical question for personalization
- Directly maps to pain points your recommendations will solve
- Allows for problem-solution framing in the report
- Helps prioritize tool categories in final recommendations

**Recommendation Mapping:**
- **A (Traffic):** SEO tools (Ahrefs, Ubersuggest), content tools, social media scheduling, paid ad platforms, guest posting tools, backlink tools.
- **B (Conversion):** Landing page builders (Unbounce, Instapage), A/B testing (VWO, Optimizely), form builders (Typeform), popup tools (OptinMonster), heat mapping (Hotjar).
- **C (Operations):** Project management (Asana, Monday), automation (Zapier, Make), documentation (Notion), time tracking, invoicing, inventory management.
- **D (Retention):** Email marketing platforms with automation, customer success tools, loyalty programs, community platforms, feedback tools (SurveyMonkey).
- **E (Analytics):** Google Analytics setup, data visualization (Looker Studio), attribution tools, event tracking, conversion tracking, dashboard tools.

**Conditional Logic:** This answer determines the PRIMARY recommendation category highlighted in the report

---

### Question 5: Current Tool Frustration
**Question Text:** "Which statement resonates most with you?"

**Answer Options:**
- A) I'm using too many tools that don't talk to each other
- B) I'm not sure if I'm using the right tools for my needs
- C) My current tools are too expensive for my budget
- D) I know I'm missing important tools but don't know what
- E) My tools work fine, I just want to optimize

**Why This Matters:**
- Identifies specific pain point to address in report intro
- Determines tone and framing of recommendations
- Helps decide whether to recommend consolidation vs expansion
- Provides personalization hook for email subject line

**Recommendation Mapping:**
- **A (Too Many Tools):** Recommend all-in-one solutions, emphasize integration capabilities, suggest Zapier/Make, highlight consolidation opportunities.
- **B (Wrong Tools):** Audit current stack heavily, provide direct alternatives with comparison tables, emphasize migration guides.
- **C (Too Expensive):** Filter for free/freemium options, show cost-per-feature breakdowns, highlight ROI, suggest free alternatives with upgrade paths.
- **D (Missing Tools):** Comprehensive category coverage, "essential stack" framework, prioritized implementation roadmap.
- **E (Optimization):** Advanced features of current tools, complementary tools, integration opportunities, efficiency gains.

**Conditional Logic:**
- If A or B → Tech stack analysis becomes primary focus
- If C → Show pricing tiers and cost comparisons prominently
- If D → Include "Essential Tool Checklist" in report

---

### Question 6: Team Size & Resources
**Question Text:** "How many people work on your business?"

**Answer Options:**
- A) Just me (solopreneur)
- B) Me + 1-2 contractors/part-timers
- C) Small team (3-10 people)
- D) Larger team (10+ people)

**Why This Matters:**
- Determines collaboration feature requirements
- Affects pricing tier recommendations (team vs individual plans)
- Influences complexity tolerance for implementations
- Helps gauge whether to recommend DIY vs done-for-you services

**Recommendation Mapping:**
- **A (Solo):** Individual plans, user-friendly interfaces, minimal setup required, emphasis on automation to save time, solopreneur-focused tools.
- **B (Small):** Tools with 2-3 seat options, contractor permission systems, async collaboration features, shared workspaces.
- **C (3-10):** Team collaboration features, role-based permissions, unified dashboards, team training resources, Slack integrations.
- **D (10+):** Enterprise features, admin controls, SSO, advanced permissions, API access, dedicated support.

**Conditional Logic:**
- If A selected → Highlight time-saving automation prominently
- If C or D → Include team collaboration as a recommendation filter

---

### Question 7: Tech Comfort Level
**Question Text:** "How would you describe your tech comfort level?"

**Answer Options:**
- A) Beginner - I prefer simple, no-code solutions
- B) Intermediate - I can figure most things out with tutorials
- C) Advanced - I'm comfortable with code and complex setups

**Why This Matters:**
- Critical for filtering appropriate tool complexity
- Determines whether to recommend no-code vs developer tools
- Influences support/documentation needs in recommendations
- Affects implementation guidance in the report

**Recommendation Mapping:**
- **A (Beginner):** No-code tools (Webflow, Airtable, Zapier), drag-and-drop builders, tools with templates, strong customer support, comprehensive tutorials.
- **B (Intermediate):** Low-code options, WordPress with page builders, tools with good documentation, community forums, video tutorials.
- **C (Advanced):** Developer-friendly tools, API-first platforms, headless CMS options, custom integration capabilities, GitHub integrations.

**Conditional Logic:**
- If A → Filter out tools requiring coding/technical setup
- If C → Include API capabilities and developer documentation in tool descriptions

---

## Contact Capture Screen

### Question 8: Website URL Capture
**Headline:** "Almost there! Let's analyze your tech stack."

**Question Text:** "What's your website URL?"

**Input Field:**
- Type: URL input with validation
- Placeholder: "https://yourwebsite.com"
- Helper text: "We'll analyze your current tech stack to personalize your recommendations"
- Validation: Must be valid URL format

**Optional Toggle:**
"I don't have a website yet"
- If checked → Changes analysis approach (provide starter stack instead of audit)
- Adjust email template to "recommended starter stack" vs "personalized audit"

**Why This Matters:**
- Core requirement for tech stack detection
- Enables automatic tool identification via BuiltWith/Wappalyzer APIs
- Allows comparison of current vs recommended tools
- Creates specific, actionable audit points

---

### Question 9: Email Capture
**Question Text:** "Where should we send your personalized report?"

**Input Field:**
- Type: Email with validation
- Placeholder: "you@email.com"

**Additional Opt-ins (checkboxes):**
- [x] "Send me weekly tips on growing my online business" (pre-checked)
- [ ] "I'm interested in a 30-minute strategy consultation" (drives consultation upsells)

**Privacy Note:**
"We respect your privacy. Unsubscribe anytime. No spam, ever."

---

### Final CTA Screen
**Headline:** "Analyzing Your Tech Stack..."

**Subheadline:** "Your personalized report will arrive in your inbox within 5 minutes."

**Animation/Visual:**
- Progress bar or animated analysis graphic
- "Detecting tools..."
- "Comparing alternatives..."
- "Calculating ROI opportunities..."

**What Happens Next (3 steps):**
1. Check your email (from [Your Company Name])
2. Review your personalized recommendations
3. Book a free consultation if you want help implementing

**Upsell CTA:**
"Want to Skip the Wait? Book Your Free Strategy Call Now"
- Button: "Schedule My Call" → Links to Calendly
- Benefit: "Get personalized guidance from our team + early access to your report"

**Social Proof:**
Testimonial quote + photo from successful customer

---

## Progress Indicator Approach

### Visual Design
**Style:** Horizontal progress bar at top of quiz interface
- Shows "Question X of 7"
- Filled portion uses brand color
- Unfilled portion is light gray
- Smooth animation when progressing

### Alternative (More Engaging)
**Milestone-based progress:**
- Questions 1-2: "Understanding Your Business" (33%)
- Questions 3-5: "Identifying Challenges" (66%)
- Questions 6-7: "Personalizing Recommendations" (90%)
- Contact Capture: "Final Step" (100%)

### Micro-interactions
- Celebration animation when reaching 50% and 100%
- "Halfway there!" message at Q4
- Back button available on all questions (allow edits)

---

## Conditional Logic Map

### Primary Logic Flows

**Flow 1: No Website Yet**
- Toggle "I don't have a website" on Q8
- → Changes report to "Your Recommended Starter Stack"
- → Email template focuses on launch essentials
- → Removes tech stack comparison section

**Flow 2: Just Starting + First Sale Goal**
- Q1: Answer A + Q3: Answer A
- → Report emphasizes "Launch Fast" tools
- → Prioritizes free/freemium options
- → Includes "30-day launch roadmap"

**Flow 3: E-commerce + Conversion Challenge**
- Q2: Answer A + Q4: Answer B
- → Heavy focus on cart abandonment tools
- → Product page optimization recommendations
- → Checkout funnel analysis if tech stack supports it

**Flow 4: Service Business + Operations Challenge**
- Q2: Answer B + Q4: Answer C
- → CRM + scheduling tool recommendations prioritized
- → Proposal/invoicing automation highlighted
- → Client portal solutions featured

**Flow 5: Scaling + Integration Frustration**
- Q3: Answer C + Q5: Answer A
- → Integration platform (Zapier/Make) featured prominently
- → API-enabled tools prioritized
- → Workflow automation templates included

**Flow 6: Advanced User + Optimization Focus**
- Q7: Answer C + Q5: Answer E
- → Developer-friendly tools highlighted
- → API documentation links included
- → Custom integration opportunities mentioned

---

## Email Report Structure

### Subject Line Personalization
Based on Q5 (Current Frustration):
- Answer A: "Your Tool Integration Blueprint (+ Your Tech Stack Analysis)"
- Answer B: "Are You Using the Right Tools? Your Custom Analysis Inside"
- Answer C: "How to Cut Your Tool Costs by 40% - Your Report"
- Answer D: "The 7 Tools You're Missing - Personalized for [Company Name]"
- Answer E: "Your Optimization Roadmap - [Company Name] Tech Stack Analysis"

### Email Content Sections

**1. Personalized Intro**
Reference their specific answers:
"As a [business stage] [business model] looking to [revenue goal], here's what we found..."

**2. Current Tech Stack Analysis**
- Tools detected on their website
- Rating for each tool (fit score)
- Potential issues identified

**3. Recommended Tools (Categorized)**
Top 3 Priority Categories based on:
- Q4 (Biggest Challenge) - Primary category
- Q2 (Business Model) - Secondary category
- Q5 (Frustration) - Tertiary category

For each tool:
- Tool name + affiliate link
- Why we recommend it for their specific situation
- Pricing info
- Integration compatibility with detected stack
- Implementation difficulty (based on Q7)

**4. Copy/Conversion Improvements**
- 3-5 specific observations from their website
- Quick wins they can implement today
- A/B test suggestions

**5. Implementation Roadmap**
Prioritized 30/60/90 day plan:
- Month 1: Critical tools (based on Q4)
- Month 2: Growth tools
- Month 3: Optimization tools

**6. Consultation CTA**
"Want help implementing these recommendations?"
- Button: "Book Your Free 30-Min Strategy Call"
- Value prop: "We'll create a custom implementation plan for your business"

---

## Recommendation Matrix

### Priority Weighting System

Each answer contributes to a weighted score for tool categories:

| Tool Category | Q1 Weight | Q2 Weight | Q3 Weight | Q4 Weight | Q5 Weight | Q6 Weight | Q7 Weight |
|---------------|-----------|-----------|-----------|-----------|-----------|-----------|-----------|
| Email Marketing | 10% | 20% | 10% | 30% | 10% | 5% | 15% |
| CRM | 15% | 25% | 15% | 20% | 5% | 15% | 5% |
| Analytics | 10% | 10% | 20% | 35% | 15% | 5% | 5% |
| Landing Pages | 15% | 15% | 10% | 40% | 10% | 5% | 5% |
| E-commerce | 5% | 50% | 15% | 15% | 5% | 5% | 5% |
| Automation | 15% | 10% | 20% | 10% | 30% | 10% | 5% |
| SEO Tools | 10% | 15% | 15% | 40% | 10% | 5% | 5% |
| Project Mgmt | 10% | 15% | 10% | 15% | 20% | 25% | 5% |

Q4 (Biggest Challenge) always gets highest weight as it's the primary pain point.

### Tool Filtering Logic

**Budget Filters (based on Q3 - Revenue Goal):**
- Answer A: Free tier required or <$30/month
- Answer B: <$100/month
- Answer C: <$300/month
- Answer D: No budget cap, focus on ROI

**Complexity Filters (based on Q7 - Tech Level):**
- Answer A: Must have drag-and-drop or no-code interface
- Answer B: Can include low-code, must have good docs
- Answer C: Can include developer tools, API-first platforms

**Team Filters (based on Q6 - Team Size):**
- Answer A: Individual plans only
- Answer B: 2-5 seat plans
- Answer C: 5-15 seat plans
- Answer D: Enterprise/unlimited plans

---

## Conversion Optimization Tips

### Quiz Experience Optimizations

1. **Auto-save Progress:** Store answers in localStorage so users can return
2. **Mobile-first Design:** 70% of users will be on mobile
3. **Answer Preview:** Show answer text in progress bar (e.g., "E-commerce | Scaling")
4. **Keyboard Navigation:** Arrow keys to navigate, Enter to select
5. **Time Estimate:** Show "2 min remaining" based on average completion
6. **Exit Intent:** Popup on exit attempt at 50%+ completion: "Finish your report!"

### Email Deliverability

1. **Send from Personal Name:** "Kevin from [Company]" not "noreply@"
2. **Plain Text + HTML:** Higher deliverability with multipart
3. **Personalization Tokens:** Use first name, company name throughout
4. **Link Tracking:** UTM parameters on all affiliate links for attribution
5. **Follow-up Sequence:**
   - Day 0: Report delivery
   - Day 2: "Did you see these recommendations?" (unopened segment)
   - Day 4: "Implementation question?" (opened but no CTA click)
   - Day 7: Case study of similar business (consultation nurture)

### Consultation Conversion

1. **Scarcity:** "3 consultation slots available this week"
2. **Value Stack:** List what's included in the 30-min call
3. **Qualification:** "Best for businesses doing $5k+/month" (if applicable)
4. **Social Proof:** "Join 47 businesses we've helped this month"
5. **Risk Reversal:** "No pressure, just insights. Cancel anytime."

---

## Technical Implementation Notes

### Tech Stack Detection APIs
- **Primary:** BuiltWith API (paid but comprehensive)
- **Alternative:** Wappalyzer API (freemium, good for popular tools)
- **Fallback:** Manual scraping of common tool indicators (analytics IDs, meta tags)

### Data Points to Capture
Store all quiz responses with:
- Timestamp
- User agent (device type)
- Referral source (UTM parameters)
- Time spent per question
- Any back-button usage (indicates confusion)

### A/B Testing Opportunities
- Question order (test Q7 earlier vs later)
- Answer option phrasing
- Progress indicator style
- Email subject lines
- CTA button colors and copy

### Analytics Events to Track
- Quiz started
- Each question answered
- Back button used
- Quiz abandoned (which question)
- Quiz completed
- Email opened
- Report links clicked
- Consultation booked
- Affiliate link clicked

---

## Success Metrics

### Primary KPIs
1. **Quiz Completion Rate:** Target >60%
2. **Email Delivery Rate:** Target >95%
3. **Email Open Rate:** Target >40%
4. **Report Link Click Rate:** Target >25%
5. **Consultation Booking Rate:** Target >5%
6. **Affiliate Click-Through Rate:** Target >15%

### Optimization Metrics
- Time to complete quiz (target: <3 minutes)
- Drop-off by question (identify problem questions)
- Most common answer combinations (segment audiences)
- Correlation between answers and consultation bookings

---

## Example User Journey

**Sarah - Service-based Solopreneur**

1. **Q1:** Answers "B - Early traction"
2. **Q2:** Answers "B - Service-based"
3. **Q3:** Answers "B - Reach consistent $5k-$10k/month"
4. **Q4:** Answers "C - Managing operations/workflows"
5. **Q5:** Answers "A - Too many tools that don't talk to each other"
6. **Q6:** Answers "A - Just me"
7. **Q7:** Answers "B - Intermediate"
8. **URL:** sarahconsulting.com
9. **Email:** sarah@sarahconsulting.com + opts into consultation

**Her Report Includes:**
- **Tech Stack Found:** WordPress, Calendly, PayPal, Mailchimp, Google Analytics
- **Primary Recommendations:**
  - Replace scattered tools with HubSpot CRM (affiliate link)
  - Add Zapier to connect existing tools (affiliate link)
  - Upgrade to Acuity Scheduling for better client management (affiliate link)
  - Consider Dubsado for client onboarding automation (affiliate link)
- **Quick Wins:**
  - Automate invoice reminders through Zapier
  - Create email templates in Mailchimp for onboarding
  - Set up analytics goals for consultation bookings
- **30-Day Roadmap:** Consolidate to HubSpot, automate 3 repetitive workflows
- **Consultation Offer:** "Let's build your operations stack together"

**Result:** Sarah books consultation, implements HubSpot (commission), uses Zapier recommendation (commission)

---

## Appendix: Tool Categories & Examples

### Email Marketing
- Free/Entry: Mailchimp, Sender, MailerLite
- Mid-tier: ConvertKit, ActiveCampaign, Drip
- Advanced: HubSpot, Klaviyo (e-commerce)

### CRM
- Free: HubSpot Free, Zoho CRM Free
- Mid-tier: Pipedrive, Copper, Folk
- Advanced: Salesforce, HubSpot Pro

### Landing Pages
- No-code: Carrd, Unbounce, Instapage
- Low-code: Webflow, WordPress + Elementor
- Advanced: Custom development

### E-commerce
- Entry: Gumroad, Stan Store
- Mid-tier: Shopify, WooCommerce
- Advanced: BigCommerce, Custom

### Analytics
- Free: Google Analytics 4, Plausible
- Mid-tier: Mixpanel, Amplitude
- Advanced: Segment, Heap

### Automation
- Entry: Zapier, Make (Integromat)
- Mid-tier: n8n, Automate.io
- Advanced: Custom API integrations

### SEO
- Free: Google Search Console, Ubersuggest
- Mid-tier: Ahrefs, SEMrush, Moz
- Advanced: Enterprise SEO platforms

### Project Management
- Free: Trello, Asana Basic, ClickUp Free
- Mid-tier: Monday.com, Notion
- Advanced: Jira, Basecamp

---

## Implementation Checklist

- [ ] Design quiz UI/UX mockups
- [ ] Set up quiz logic engine (conditional branching)
- [ ] Integrate tech stack detection API
- [ ] Build recommendation algorithm
- [ ] Create email templates (8-10 variations based on answers)
- [ ] Set up affiliate link tracking
- [ ] Configure CRM integration for lead capture
- [ ] Build consultation booking funnel
- [ ] Set up analytics tracking
- [ ] Create A/B testing framework
- [ ] Write email nurture sequence
- [ ] Design report PDF template
- [ ] Test all user journeys
- [ ] Set up monitoring/alerting

---

**Document Version:** 1.0
**Last Updated:** 2025-12-10
**Author:** Claude Code
**Status:** Ready for Implementation