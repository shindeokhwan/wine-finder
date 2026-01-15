# Frontend Rules - Wine Finder

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19 | UI Framework |
| TypeScript | 5.6+ | Type Safety |
| Vite | 7 | Build Tool |
| Tailwind CSS | 4 | Styling |
| Motion | 12 | Animations |

## Project Structure

```
src/
├── types/          # TypeScript type definitions
├── data/           # Static data (wines)
├── utils/          # Utility functions (recommendation engine)
├── hooks/          # Custom React hooks
├── components/     # React components
└── assets/         # Images, fonts
```

## TypeScript Standards

### Import Convention

```typescript
// Type-only imports (verbatimModuleSyntax)
import type { Wine, WineType } from "../types/wine";

// Value imports
import { wines } from "../data/wines";
import { getRecommendations } from "../utils/recommendation";
```

### Type Definitions

```typescript
// Use union types for fixed values
type WineType = "Red" | "White" | "Sparkling";

// Interface for objects
interface Wine {
  id: string;
  name: string;
  type: WineType;
  // ...
}

// Generic types for reusable components
interface SelectionOption<T> {
  value: T;
  label: string;
}
```

## Component Patterns

### Functional Component

```typescript
interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function Component({ value, onChange }: Props) {
  const handleChange = useCallback((newValue: string) => {
    onChange(newValue);
  }, [onChange]);

  return (
    <div>...</div>
  );
}
```

### Animation Component

```typescript
import { motion, AnimatePresence } from "motion/react";

export default function AnimatedComponent({ isVisible }: { isVisible: boolean }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          Content
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

## Tailwind CSS Guidelines

### Color Scheme

```css
/* Primary wine colors */
--wine-primary: #8e1a32;
--wine-accent: #e6b3b3;
--wine-dark: #2c0812;

/* Usage */
bg-[#8e1a32]
text-[#e6b3b3]
border-[#8e1a32]
```

### Layout Constraints

```typescript
// Fixed container (MUST maintain)
className="w-[1920px] h-[540px]"

// Do NOT use responsive breakpoints for main container
// Components inside can use relative sizing
```

## State Management

### Custom Hook Pattern

```typescript
export function useWineWizard() {
  const [step, setStep] = useState<WizardStep>("wineType");
  const [preferences, setPreferences] = useState<UserPreferences>(initial);

  const nextStep = useCallback(() => {
    // logic
  }, [dependencies]);

  return {
    step,
    preferences,
    nextStep,
    // ...
  };
}
```

## Build Requirements

```bash
# MUST run before committing
npm run build

# Check for TypeScript errors
# Check for unused imports
# Verify bundle size
```

## Do's and Don'ts

### Do's
- Use `import type` for type-only imports
- Keep components under 200 lines
- Use `motion/react` for animations
- Follow Tailwind utility-first approach
- Maintain fixed 1920x540 layout

### Don'ts
- Don't use `any` type
- Don't use inline styles (use Tailwind)
- Don't break fixed layout dimensions
- Don't skip build verification
- Don't use class components
