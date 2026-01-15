import { motion, AnimatePresence } from "motion/react";
import SelectionCard from "./SelectionCard";
import type { SelectionOption, WizardStep } from "../types/wine";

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

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

export function QuestionStep<T>({
  step,
  title,
  subtitle,
  options,
  selectedValue,
  onSelect,
  onNext,
  onPrev,
  isFirstStep = false,
  isLastStep = false,
}: QuestionStepProps<T>) {
  const isSelected = selectedValue !== null;

  // Determine grid columns based on number of options - all in single row
  const getGridCols = () => {
    if (options.length === 2) {
      return "grid-cols-2";
    }
    if (options.length === 3) {
      return "grid-cols-3";
    }
    if (options.length === 4) {
      return "grid-cols-4";
    }
    // 5 or more options
    return "grid-cols-4";
  };

  return (
    <AnimatePresence mode="wait" custom={1}>
      <motion.div
        key={step}
        custom={1}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{
          x: { type: "spring", stiffness: 300, damping: 30 },
          opacity: { duration: 0.2 },
        }}
        className="flex flex-col items-center w-full max-w-3xl mx-auto px-4"
      >
        {/* Header - Title and Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-4"
        >
          <h2 className="text-xl font-bold text-[#e6b3b3] mb-1">
            {title}
          </h2>
          <p className="text-[#999] text-xs">{subtitle}</p>
        </motion.div>

        {/* Selection Card Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`grid ${getGridCols()} gap-3 w-full mb-4`}
        >
          {options.map((option, index) => (
            <motion.div
              key={String(option.value)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <SelectionCard
                option={option}
                isSelected={selectedValue === option.value}
                onClick={() => onSelect(option.value)}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex justify-between items-center w-full max-w-md"
        >
          {/* Previous Button */}
          {!isFirstStep && onPrev ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onPrev}
              className="px-5 py-2 border border-[#8e1a32] text-[#e6b3b3] rounded-lg text-sm
                         hover:bg-[#8e1a32]/10 transition-colors duration-200"
            >
              이전
            </motion.button>
          ) : (
            <div />
          )}

          {/* Next Button */}
          <motion.button
            whileHover={isSelected ? { scale: 1.02 } : {}}
            whileTap={isSelected ? { scale: 0.98 } : {}}
            onClick={onNext}
            disabled={!isSelected}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${
                isSelected
                  ? "bg-[#8e1a32] text-white hover:bg-[#b02341] cursor-pointer"
                  : "bg-[#8e1a32]/40 text-white/50 cursor-not-allowed"
              }`}
          >
            {isLastStep ? "추천받기" : "다음"}
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default QuestionStep;
