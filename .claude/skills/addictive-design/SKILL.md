---
name: addictive-design
description: Apply psychological design principles to make web applications habit-forming and engaging. Use when building UI/UX, designing user flows, creating onboarding, implementing rewards, notifications, or any feature where user engagement and retention matter. Covers dopamine loops, emotional design, friction reduction, and monetization psychology.
---

# Addictive Design Skill

Apply behavioral psychology and proven engagement patterns to make web applications genuinely habit-forming. These strategies powered Tinder, Duolingo, Phantom, Revolut, and other billion-dollar products.

**When to invoke this skill**: Building any feature involving user engagement, retention, onboarding, rewards, notifications, social interactions, or monetization.

## Core Philosophy

Great products are legal drugs. They don't just solve problems—they create habits. The goal isn't manipulation; it's designing experiences so satisfying users genuinely want to return.

**The key insight**: Features don't win markets. Psychology does. Match.com had a 20-year head start on Tinder. Duolingo beat Rosetta Stone. Phantom beat MetaMask. They won by understanding human behavior, not by building better technology.

---

## The Five Addiction Principles

### 1. Dopamine Micro-Dosing

Create addiction loops through tiny, frequent rewards.

**The psychology**: Every interaction should create a micro-moment of anticipation. The brain craves uncertainty—will this be rewarding? The split-second of not knowing triggers dopamine. Then delivering the reward (variably) completes the loop and creates craving for repetition.

**Pattern toolkit**:
- **Variable rewards**: Never give the same reward every time. Randomize timing, type, or magnitude.
- **Anticipation gaps**: Create brief moments of uncertainty before revealing outcomes (200-400ms delays before positive reveals).
- **Stacking micro-wins**: Multiple small rewards beat one big reward for habit formation.
- **The slot machine principle**: Action → anticipation → variable outcome → desire to repeat.

**In the wild**:
- Swipe → brief pause → match/no match (Tinder)
- Answer question → animation → correct/incorrect with personality (Duolingo)
- Pull to refresh → spinner → new content (social apps)
- Open app → what's new today? (streaks, notifications, updates)

**Questions to ask**:
- Where can we add anticipation before outcomes?
- What rewards can be varied or randomized?
- Are we dripping rewards or dumping them all at once?
- Is there a core loop users will want to repeat?

---

### 2. Onboarding to Aha Moment

Get users to their first dopamine hit in under 60 seconds.

**The psychology**: Every extra step loses users. Traditional onboarding optimizes for data collection; addictive onboarding optimizes for the first "this is amazing" moment. Once users feel the magic, they'll give you their data willingly.

**Pattern toolkit**:
- **Core loop first**: Let users DO the main thing before asking for anything.
- **Progressive profiling**: Collect user data over time, not upfront.
- **Immediate value**: Show, don't tell. Let them experience the magic.
- **Defer everything deferrable**: Email verification, profile completion, preferences—all later.

**The contrast**:
```
Traditional: Sign up → Verify → Profile → Tutorial → MAYBE use app
Addictive:   One click → USE APP → "Want to save progress?" → Profile over time
```

**In the wild**:
- Facebook login → grab photos → start swiping in <60 seconds (Tinder)
- Pick language → start lesson immediately → sign up to save progress (Duolingo)
- Connect wallet → see your assets → explore features (Phantom)

**Questions to ask**:
- What's the absolute minimum before users can experience core value?
- What are we asking for that could be deferred?
- Can users try before signing up?
- How many seconds until the first "wow"?

---

### 3. Rejection-Proof Design

Remove the fear that kills engagement.

**The psychology**: Fear of rejection stops people from trying. If failure is visible and painful, users disengage. Make failure invisible or reframe it as progress.

**The principle**: If users don't know they're being rejected, it doesn't hurt. If it doesn't hurt, they keep playing.

**Pattern toolkit**:
- **Double-blind interactions**: Neither party knows about rejection (mutual matching).
- **No public failure**: Never show users who ignored/rejected them.
- **Reframe negatives**: "Not a match" beats "Rejected." "Almost!" beats "Wrong."
- **Soft fails**: Partial credit, "almost there," streaks that can be repaired.
- **Recovery mechanisms**: Streak freezes, undo options, second chances.

**In the wild**:
- Only matched users can message—no ignored DMs (Tinder)
- "Streak freeze" lets you miss a day without losing progress (Duolingo)
- "Close!" instead of "Wrong!" with encouraging animation (Duolingo)
- Hide view counts, read receipts, or make them optional (various)

**Questions to ask**:
- Where do users currently experience visible failure or rejection?
- Can rejection be made invisible to one or both parties?
- How can error states be reframed as encouragement?
- What recovery mechanisms exist for negative outcomes?

---

### 4. Victory Visualization

Make wins feel bigger than they are.

**The psychology**: The brain doesn't distinguish between big and small wins if they're celebrated the same way. Over-the-top celebration trains users to crave that feeling. These moments also become shareable, turning users into marketers.

**The amplification formula**:
```
Boring:    ✓ Task completed
Addictive: 🎉 Confetti explosion + sound + screen takeover + "AMAZING!" + shareable card
```

**Pattern toolkit**:
- **Celebration screens**: Full-screen takeovers or modals for achievements.
- **Layered feedback**: Animation + sound + copy working together.
- **Social proof integration**: Make achievements inherently shareable/screenshot-worthy.
- **Progress visualization**: Show accumulation visually—streaks, levels, progress bars, collections.
- **Escalating celebrations**: Bigger wins get bigger celebrations, training users to pursue them.

**In the wild**:
- Match screen with exploding hearts, full-screen modal (Tinder)
- Owl dancing, confetti, streak flames (Duolingo)
- Card flip animations with lighting effects (Revolut)
- Level-up ceremonies with fanfare (games)

**Questions to ask**:
- Are wins celebrated proportionally to their importance?
- Would users want to screenshot/share this moment?
- Is there visual progress users can watch accumulate?
- Do celebrations feel earned or cheap?

---

### 5. Value-First Monetization

Earn the right to ask for money by creating addiction first.

**The psychology**: Users pay to enhance experiences they already love, not to unlock experiences they haven't tried. Premature paywalls create resentment; contextual upsells feel like gifts.

**The timing formula**:
```
Wrong: Sign up → Paywall → Maybe use app
Right: Sign up → Get addicted → Hit natural limit → "Want 10x more?"
```

**Pattern toolkit**:
- **Hook first**: Complete addiction loop before any monetization appears.
- **Contextual offers**: Show premium when users want MORE of what they have.
- **Enhancement, not gates**: Premium amplifies core value, doesn't unlock it.
- **Loss aversion framing**: "Don't miss out" beats "Get more."
- **Natural friction points**: Upsell when users hit genuine limits, not artificial ones.

**In the wild**:
- Already getting matches? → Boost for 10x visibility (Tinder)
- Loving the lessons? → Premium for offline + no ads (Duolingo)
- Using the wallet daily? → Premium card with cashback (Revolut)

**Questions to ask**:
- Are users addicted before seeing any premium offer?
- Do offers appear at high-desire moments (not random)?
- Does premium enhance or gate the core experience?
- Is the free tier genuinely valuable (not crippled)?

---

## Emotional Design Layer

Layer these on top of the five principles for deeper connection.

### Character & Personality

**Why it works**: Humans anthropomorphize. A product with personality feels like a relationship, not a tool.

**Applications**:
- Mascots with expressions that react to user behavior
- Personality in microcopy ("Oops!" vs "Error 404")
- Idle animations that make the interface feel alive
- Contextual emotional responses (celebrating wins, sympathizing with losses)

### Polish as Trust

**Why it works**: In high-stakes domains (finance, health, crypto), polish signals competence. Users trust beautiful things more.

**Applications**:
- Smooth 60fps animations throughout
- Thoughtful micro-interactions on every click
- Premium visual details (shadows, gradients, depth)
- Consistent, intentional motion language

### Responsive Feedback

**Why it works**: Interactivity creates presence. Users feel more connected to interfaces that respond meaningfully.

**Applications**:
- Hover states that feel alive (scale, glow, color shifts)
- Click feedback with micro-animations
- Draggable elements where appropriate
- Cursor changes that signal interactivity
- Spring physics for organic feel

---

## Feature Review Checklist

Run every feature through these questions:

### Dopamine
- [ ] Is there anticipation before the outcome?
- [ ] Is there variability in rewards?
- [ ] Does success trigger a visible/feelable response?
- [ ] Are rewards frequent enough to build habit?

### Friction
- [ ] Can users reach core value in <60 seconds?
- [ ] What can be deferred until after first value?
- [ ] Are there unnecessary steps to cut?
- [ ] Does the critical path feel instant?

### Safety
- [ ] Are failure states invisible or soft?
- [ ] Can users recover from mistakes easily?
- [ ] Is rejection hidden from affected parties?
- [ ] Does error copy encourage rather than shame?

### Celebration
- [ ] Are wins celebrated proportionally?
- [ ] Is there rich visual feedback?
- [ ] Are achievements shareable?
- [ ] Do celebrations feel earned?

### Monetization
- [ ] Are users hooked before seeing premium?
- [ ] Do offers appear at high-desire moments?
- [ ] Does premium enhance (not gate)?
- [ ] Is free tier genuinely valuable?

---

## Anti-Patterns to Avoid

Dark patterns that create short-term gains but long-term damage:

- **Hidden exits**: Hiding unsubscribe/cancel/delete
- **Fake urgency**: "Only 2 left!" when there aren't
- **Guilt manipulation**: Overdoing "Your owl is sad" (light touch OK)
- **Bait-and-switch**: Pricing or features that change after commitment
- **Notification spam**: Training users to ignore you
- **Roach motels**: Easy to enter, hard to leave

**The principle**: Addictive design makes users *want* to stay, not makes it *hard* to leave. Genuine habit formation beats dark pattern retention every time.

---

## Quick Reference

```
┌─────────────────────────────────────────┐
│  5. VALUE-FIRST MONETIZATION            │
│     Premium after addiction             │
├─────────────────────────────────────────┤
│  4. VICTORY VISUALIZATION               │
│     Celebrate wins dramatically         │
├─────────────────────────────────────────┤
│  3. REJECTION-PROOF DESIGN              │
│     Make failure invisible              │
├─────────────────────────────────────────┤
│  2. ONBOARDING TO AHA                   │
│     First value in <60 seconds          │
├─────────────────────────────────────────┤
│  1. DOPAMINE MICRO-DOSING               │
│     Variable rewards, anticipation      │
└─────────────────────────────────────────┘
        + EMOTIONAL DESIGN LAYER
   (Character, Polish, Responsive Feedback)
```

Work from the bottom up. Dopamine loops are the foundation; monetization is the roof.

---

## Web-Specific Considerations

**Browser advantages to leverage**:
- Hover states — anticipation and preview on mouse movement
- Keyboard shortcuts — power user engagement and speed
- Browser notifications — re-engagement (with permission)
- URL state — shareable moments, deep linking to achievements
- LocalStorage — persist streaks/progress/preferences without login
- CSS animations — performant, smooth, no library overhead
- Cursor customization — personality and interaction feedback

**Web constraints to design around**:
- No push notifications without permission → use email, in-app notifications
- Tab switching means lost attention → make return rewarding, not punishing
- Perceived performance matters → optimize aggressively, use skeleton screens
- No haptics → compensate with visual and audio feedback
