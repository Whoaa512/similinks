# Simulinks: Game Specification

## Overview

**Pitch:** Find hidden connections between 16 items—but beware, some belong to multiple groups.

**Name Origin:** Similar + Links = Simulinks

## Differentiators from NYT Connections

1. **Overlapping Groups** - Items can legitimately belong to multiple categories
2. **Unlimited Puzzles** - Play anytime, not just daily
3. **Vibe-Based Categories** - "Things that feel cozy" vs rigid taxonomy
4. **Community Puzzles** - User-generated content with in-app builder
5. **Growing Library** - All puzzles cached to feed unlimited play

## Core Mechanics

### Gameplay
- 4x4 grid (16 items)
- 4 groups of 4 items each
- Tap to select (max 4 items)
- Submit to check guess
- 4 mistakes allowed before game over

### Feedback
- **Correct:** Group clears, theme revealed with difficulty color
- **One Away:** Toast notification when 3/4 items correct
- **Wrong:** Shake animation, mistake counter decrements

### Overlap Mechanic
- **Easy puzzles:** No overlapping validity
- **Medium puzzles:** 1-2 items fit multiple groups
- **Hard puzzles:** Heavy overlap, red herrings everywhere

### Win/Lose States
- **Win:** All 4 groups found, stats shown, share button
- **Lose:** Answers revealed + offer new random puzzle

## Content

### Category Types
1. **Semantic** - Share a trait ("Red things")
2. **Compound** - Complete a phrase ("___ BALL")
3. **Cultural** - References, memes, proper nouns
4. **Wordplay** - Puns, anagrams, phonetics
5. **Vibes** - Subjective feel ("Things that feel cozy")

### Difficulty Tiers (by color)
| Tier | Color | Description |
|------|-------|-------------|
| 1 | Yellow | Obvious, surface-level |
| 2 | Green | Requires second thought |
| 3 | Blue | Domain knowledge needed |
| 4 | Purple | Abstract, wordplay, tricky |

### Content Pipeline
- **Phase 1:** Public word data + AI-generated with human review
- **Phase 2:** Community submissions via in-app builder
- **Storage:** All puzzles cached to build unlimited library

## Modes

### Daily Challenge
- One unique puzzle per day
- Resets at midnight UTC (global)
- Same puzzle for all players
- Streak tracking

### Unlimited Play
- Random puzzles from library
- No limit on plays per day
- Mix of difficulties

### Community Puzzles
- In-app puzzle builder
- Submission queue with moderation
- Creator attribution

## Progression & Social

### Stats Tracked
- Win rate
- Average mistakes
- Perfect games (0 mistakes)
- Current streak / best streak
- Puzzles solved by difficulty

### Streaks
- Daily challenge completion
- 1 free streak freeze per week
- Milestones: 7, 30, 100, 365 days

### Share Results
```
Simulinks #247
🟨🟨🟨🟨
🟩🟩🟩🟩
🟦🟦🟦🟦
🟪🟪🟪🟪
✓ 2 mistakes
```

## User Experience

### Platform
- **Mobile-first PWA**
- Installable on home screen
- Offline support for cached puzzles
- Responsive for desktop (480px max-width centered)

### Visual Style
- **Dark mode default** with light mode toggle
- Playful and colorful
- Modern aesthetic
- Rounded corners, smooth animations

### Layout (mobile)
```
┌─────────────────────────┐
│ Logo    [streak] [menu] │
├─────────────────────────┤
│ ┌─────────────────────┐ │
│ │   Solved Groups     │ │
│ │   (expand as found) │ │
│ └─────────────────────┘ │
├─────────────────────────┤
│ ┌───┬───┬───┬───┐      │
│ │   │   │   │   │      │
│ ├───┼───┼───┼───┤      │
│ │   │   │   │   │      │
│ ├───┼───┼───┼───┤      │
│ │   │   │   │   │      │
│ ├───┼───┼───┼───┤      │
│ │   │   │   │   │      │
│ └───┴───┴───┴───┘      │
├─────────────────────────┤
│ [Shuffle] [Deselect] [Submit] │
├─────────────────────────┤
│     ● ● ● ○ mistakes    │
└─────────────────────────┘
```

### Animations (Framer Motion)
- Tile selection: spring bounce (200ms)
- Correct guess: tiles fly up, merge into solved row
- Wrong guess: horizontal shake
- Win: confetti burst
- Reduced motion: respect `prefers-reduced-motion`

### Accessibility
- Color + pattern per difficulty tier
- Full keyboard navigation
- Screen reader labels
- Touch targets: 80px minimum
- `touch-action: manipulation` for mobile

## Accounts & Auth

### Anonymous Mode
- Play without login
- Stats stored in localStorage
- Lost if browser data cleared

### Optional Sign-In
- Google OAuth
- Apple Sign-In
- Sync stats across devices
- Required for community submissions

## Technical Architecture

### Stack
- **Frontend:** React + TypeScript + Vite
- **Styling:** CSS Modules, dark/light themes
- **Animation:** Framer Motion
- **State:** useReducer + Context
- **Storage:** localStorage + cloud sync (authenticated)
- **PWA:** Service worker, manifest

### Data Structures

```typescript
interface Puzzle {
  id: string;
  date?: string;           // for daily puzzles
  difficulty: 'easy' | 'medium' | 'hard';
  groups: Group[];
  createdBy?: string;      // user ID for community puzzles
}

interface Group {
  id: string;
  theme: string;           // "Types of bread"
  tier: 1 | 2 | 3 | 4;     // difficulty color
  items: string[];         // exactly 4
  isVibe?: boolean;        // vibe-based category
}

interface GameState {
  puzzle: Puzzle;
  selected: Set<string>;
  solved: string[];        // group IDs in solve order
  mistakes: number;
  phase: 'playing' | 'won' | 'lost';
}
```

### API Endpoints (future)
- `GET /puzzle/daily` - Today's puzzle
- `GET /puzzle/random` - Random from library
- `POST /puzzle` - Submit community puzzle
- `GET /user/stats` - User statistics
- `POST /user/sync` - Sync local stats to cloud

## Onboarding

### Tutorial Puzzle
- First-time players get guided tutorial
- Explicitly teaches overlap mechanic
- Shows "Valid, but not today's answer" feedback
- Completes before accessing main game

### Contextual Hints
- "One Away" toast when 3/4 correct
- Difficulty colors explained on first solve
- Vibes category explained when encountered

## Monetization (Future)

### Free Forever
- Daily puzzle
- Unlimited random play
- Basic stats

### Premium (TBD pricing)
- Full archive access
- Themed puzzle packs
- Advanced stats
- Cosmetic themes
- Ad-free experience

### Principles
- Never paywall daily puzzle
- No pay-to-win hints
- No energy/lives system
- No lootboxes

---

## MVP Scope

### Phase 1: Core Game
- [ ] 4x4 grid with tap-to-select
- [ ] Submit/check logic (correct, wrong, one-away)
- [ ] 4 mistakes → game over
- [ ] Solved groups display with colors
- [ ] Win/lose states with answer reveal
- [ ] Tutorial puzzle for overlap mechanic
- [ ] Restart button

### Phase 2: Polish
- [ ] Framer Motion animations
- [ ] Dark/light mode toggle
- [ ] Shuffle button
- [ ] Share emoji grid
- [ ] PWA manifest + service worker

### Phase 3: Content
- [ ] Daily puzzle system (midnight UTC)
- [ ] Random puzzle from library
- [ ] AI puzzle generation pipeline
- [ ] Puzzle review/edit tooling

### Phase 4: Social
- [ ] Google/Apple sign-in
- [ ] Stats dashboard
- [ ] Streak tracking
- [ ] Cloud sync

### Phase 5: Community
- [ ] In-app puzzle builder
- [ ] Submission moderation queue
- [ ] Creator attribution

---

## Design Principles

1. **Teach the twist** - Overlap mechanic must be learned, not discovered through frustration
2. **Vibes > taxonomy** - Categories should feel intuitive, not pedantic
3. **Fast feedback** - Every tap acknowledged within 50ms
4. **Respect time** - No artificial gates, energy systems, or forced waiting
5. **Shared experience** - Daily puzzle creates community conversation
