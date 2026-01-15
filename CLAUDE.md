# CLAUDE.md - Wine Finder Project Control Tower

This file serves as the central control tower for Claude Code guidance in this repository.
For detailed rules, refer to the Context Map below.

## Project Overview

**Wine Finder** - Interactive wine recommendation web application based on user preferences.

### Technology Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 with TypeScript |
| Build Tool | Vite 7 (HMR, Fast Bundling) |
| Styling | Tailwind CSS 4 |
| Animation | Motion (Framer Motion) |
| State | React Hooks (useState, useCallback, useMemo) |

### Project Architecture

```
src/
├── main.tsx              # Application entry point
├── App.tsx               # Root component (wizard orchestration)
├── index.css             # Global styles (Tailwind import)
├── types/
│   └── wine.ts           # Type definitions
├── data/
│   └── wines.ts          # Wine database
├── utils/
│   └── recommendation.ts # Recommendation engine
├── hooks/
│   └── useWineWizard.ts  # Wizard state management
├── components/
│   ├── SelectionCard.tsx     # Card-style selection UI
│   ├── WineCard.tsx          # Result card (Top 3)
│   ├── StepIndicator.tsx     # Progress stepper
│   ├── QuestionStep.tsx      # Question step container
│   └── WineDetailModal.tsx   # Wine detail modal
└── assets/               # Wine images, backgrounds
```

## Golden Rules

| Rule | Description |
|------|-------------|
| Build Test | MUST run `npm run build` after all code work |
| Fixed Layout | Maintain 1920x540px fixed dimensions |
| Type Safety | Use TypeScript strict mode, `import type` for types |
| Component Size | Keep components focused and under 200 lines |
| No Emojis | In code comments (UI emojis are allowed for UX) |

## Essential Commands

```bash
# Development
npm run dev       # Start dev server with HMR
npm run build     # Type-check and build for production
npm run lint      # Run ESLint
npm run preview   # Preview production build
```

## Sub-Agent Configuration

### Recommended Agents

| Agent | Purpose |
|-------|---------|
| ui-component | React component development |
| code-reviewer | Code quality and TypeScript review |
| ux-optimizer | UI/UX and animation optimization |

### Agent Flags

```bash
# Deep analysis mode
--seq --ultrathink

# Parallel sub-agents (max 10)
--delegate auto --concurrency 7
```

## Context Map

| File | Content |
|------|---------|
| [Frontend Rules](.claude/rules/frontend.md) | React, TypeScript, Tailwind patterns |
| [Component Guide](.claude/rules/components.md) | Component structure and conventions |

## Code Standards

### TypeScript

```typescript
// Use import type for type-only imports
import type { Wine, WineType } from "./types/wine";

// Prefer functional components
function ComponentName({ prop }: Props) { ... }

// Use explicit return types for utilities
function calculate(input: Input): Output { ... }
```

### Component Structure

```typescript
// 1. Imports (external → internal → types)
import { useState } from "react";
import { motion } from "motion/react";
import type { ComponentProps } from "./types";

// 2. Type definitions
interface Props { ... }

// 3. Helper functions/constants (if needed)
const CONSTANTS = { ... };

// 4. Component
export default function Component({ ... }: Props) {
  // hooks
  // handlers
  // render
}
```

### Tailwind CSS

- Use utility-first approach
- Extract repeated patterns to component classes
- Maintain consistent color scheme: `#8e1a32` (wine), `#e6b3b3` (accent)

## Do's & Don'ts

### Do's

- Run `npm run build` after code changes
- Keep fixed layout (1920x540px)
- Use `motion/react` for animations
- Write self-documenting code
- Separate concerns (data, logic, UI)

### Don'ts

- Don't break fixed layout dimensions
- Don't use `any` type
- Don't inline complex logic in JSX
- Don't skip TypeScript strict checks

## Animation Guidelines

```typescript
// Use motion/react consistently
import { motion, AnimatePresence } from "motion/react";

// Standard transition
transition={{ duration: 0.3, ease: "easeOut" }}

// Stagger children
transition={{ staggerChildren: 0.1 }}
```

---

*Keep this file under 200 lines. For detailed rules, refer to Context Map files.*
