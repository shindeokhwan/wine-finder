# Component Guide - Wine Finder

## Component Overview

| Component | Purpose | Location |
|-----------|---------|----------|
| SelectionCard | Card-style option selector | `components/SelectionCard.tsx` |
| WineCard | Result display card (Top 3) | `components/WineCard.tsx` |
| StepIndicator | Progress stepper | `components/StepIndicator.tsx` |
| QuestionStep | Question step container | `components/QuestionStep.tsx` |
| WineDetailModal | Wine detail overlay | `components/WineDetailModal.tsx` |

## Component Architecture

### SelectionCard

Generic card component for selecting options.

```typescript
interface SelectionCardProps<T> {
  option: SelectionOption<T>;
  isSelected: boolean;
  onClick: (value: T) => void;
  size?: "small" | "medium" | "large";
}
```

**States:**
- Default: `bg-white/5`, `border-white/10`
- Hover: `bg-white/10`, scale 1.02
- Selected: `bg-[#8e1a32]/30`, `border-[#8e1a32]`, checkmark

### WineCard

Displays wine recommendation result with ranking.

```typescript
interface WineCardProps {
  recommendation: WineRecommendation;
  rank: 1 | 2 | 3;
  delay?: number;
  onDetailClick?: (wine: Wine) => void;
}
```

**Rank Styles:**
- 1st: Gold (#FFD700), larger size
- 2nd: Silver (#C0C0C0)
- 3rd: Bronze (#CD7F32)

### StepIndicator

Shows wizard progress with clickable completed steps.

```typescript
interface StepIndicatorProps {
  steps: StepConfig[];
  currentStep: WizardStep;
  onStepClick?: (step: WizardStep) => void;
  compact?: boolean;
}
```

### QuestionStep

Container for each question step.

```typescript
interface QuestionStepProps<T> {
  step: WizardStep;
  title: string;
  subtitle: string;
  options: SelectionOption<T>[];
  selectedValue: T | null;
  onSelect: (value: T) => void;
  onNext: () => void;
  onPrev?: () => void;
  isFirstStep?: boolean;
  isLastStep?: boolean;
}
```

### WineDetailModal

Modal overlay for wine details.

```typescript
interface WineDetailModalProps {
  wine: Wine | null;
  isOpen: boolean;
  onClose: () => void;
}
```

## Animation Standards

### Entry Animations

```typescript
// Fade in up (default)
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.3 }}

// Scale in
initial={{ opacity: 0, scale: 0.9 }}
animate={{ opacity: 1, scale: 1 }}
```

### Interaction Animations

```typescript
// Hover scale
whileHover={{ scale: 1.02 }}
whileTap={{ scale: 0.98 }}

// Selection bounce
animate={{ scale: [1, 1.05, 1] }}
transition={{ duration: 0.3 }}
```

### Exit Animations

```typescript
// Use AnimatePresence
<AnimatePresence mode="wait">
  {visible && (
    <motion.div
      exit={{ opacity: 0, x: -50 }}
    >
      ...
    </motion.div>
  )}
</AnimatePresence>
```

## Size Constraints

All components must fit within 1920x540px container.

| Component | Max Height | Notes |
|-----------|------------|-------|
| StepIndicator | ~60px | Compact mode |
| QuestionStep | ~400px | Including buttons |
| WineCard | ~320px | All ranks |
| Modal | ~480px | Scrollable content |

## Styling Conventions

### Colors

```typescript
// Primary
"bg-[#8e1a32]"      // Wine red
"text-[#e6b3b3]"    // Soft pink
"border-[#8e1a32]"  // Wine border

// States
"bg-white/5"        // Default background
"bg-white/10"       // Hover background
"bg-[#8e1a32]/30"   // Selected background
```

### Spacing

```typescript
// Compact spacing for fixed layout
"p-3"   // Card padding
"gap-3" // Grid gap
"mb-2"  // Margin bottom
"text-sm" // Body text
"text-xs" // Secondary text
```
