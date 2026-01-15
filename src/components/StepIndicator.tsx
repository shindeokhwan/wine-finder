import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import type { WizardStep, StepConfig } from "../types/wine";

interface StepIndicatorProps {
  steps: StepConfig[];
  currentStep: WizardStep;
  onStepClick?: (step: WizardStep) => void;
  compact?: boolean;
}

// Step order for comparison
const STEP_ORDER: WizardStep[] = [
  "wineType",
  "acidity",
  "pairing",
  "sweetness",
  "body",
  "priceRange",
  "aroma",
  "result",
];

function getStepIndex(step: WizardStep): number {
  return STEP_ORDER.indexOf(step);
}

function isStepCompleted(step: WizardStep, currentStep: WizardStep): boolean {
  return getStepIndex(step) < getStepIndex(currentStep);
}

function isStepCurrent(step: WizardStep, currentStep: WizardStep): boolean {
  return step === currentStep;
}

// Checkmark icon component
function CheckIcon() {
  return (
    <motion.svg
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        d="M5 12l5 5L20 7"
      />
    </motion.svg>
  );
}

// Tooltip component for compact mode
function Tooltip({ children, content }: { children: React.ReactNode; content: string }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5
                       bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap z-50
                       shadow-lg"
          >
            {content}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2
                            bg-gray-900 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function StepIndicator({
  steps,
  currentStep,
  onStepClick,
  compact = false,
}: StepIndicatorProps) {
  const currentStepIndex = getStepIndex(currentStep);
  const progressPercentage = (currentStepIndex / (steps.length - 1)) * 100;

  return (
    <div className={`w-full ${compact ? "py-1" : "py-4"}`}>
      {/* Progress bar */}
      <div className="relative mb-2 mx-auto max-w-3xl px-4">
        <div className="h-0.5 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#8e1a32] to-[#c2365f] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        <div className="text-center mt-0.5">
          <span className="text-[10px] text-white/50">
            {currentStepIndex + 1} / {steps.length}
          </span>
        </div>
      </div>

      {/* Steps container */}
      <div className="relative flex items-center justify-center gap-0 mx-auto max-w-4xl px-4">
        {steps.map((stepConfig, index) => {
          const isCompleted = isStepCompleted(stepConfig.step, currentStep);
          const isCurrent = isStepCurrent(stepConfig.step, currentStep);
          const isClickable = isCompleted && onStepClick;

          const stepContent = (
            <div
              className={`flex flex-col items-center ${
                compact ? "gap-1" : "gap-2"
              }`}
            >
              {/* Step circle */}
              <motion.button
                onClick={() => isClickable && onStepClick(stepConfig.step)}
                disabled={!isClickable}
                className={`
                  relative flex items-center justify-center
                  ${compact ? "w-8 h-8" : "w-12 h-12"}
                  rounded-full border-2 transition-colors duration-300
                  ${
                    isCurrent
                      ? "bg-[#8e1a32] border-[#8e1a32] text-white"
                      : isCompleted
                      ? "bg-[#c2365f]/20 border-[#c2365f] text-[#c2365f] hover:bg-[#c2365f]/30 cursor-pointer"
                      : "bg-gray-100 border-gray-300 text-gray-400"
                  }
                  ${isClickable ? "hover:scale-110" : ""}
                `}
                whileHover={isClickable ? { scale: 1.1 } : {}}
                whileTap={isClickable ? { scale: 0.95 } : {}}
              >
                {/* Pulse animation for current step */}
                {isCurrent && (
                  <>
                    <motion.span
                      className="absolute inset-0 rounded-full bg-[#8e1a32]"
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    <motion.span
                      className="absolute inset-0 rounded-full"
                      style={{
                        boxShadow: "0 0 20px rgba(142, 26, 50, 0.6)",
                      }}
                      animate={{
                        boxShadow: [
                          "0 0 10px rgba(142, 26, 50, 0.4)",
                          "0 0 25px rgba(142, 26, 50, 0.7)",
                          "0 0 10px rgba(142, 26, 50, 0.4)",
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </>
                )}

                {/* Icon or checkmark */}
                <span className="relative z-10">
                  {isCompleted ? (
                    <CheckIcon />
                  ) : (
                    <span className={compact ? "text-sm" : "text-lg"}>
                      {stepConfig.icon}
                    </span>
                  )}
                </span>
              </motion.button>

              {/* Step title (only in non-compact mode and for current step) */}
              {!compact && isCurrent && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center"
                >
                  <p className="text-sm font-medium text-[#8e1a32]">
                    {stepConfig.title}
                  </p>
                </motion.div>
              )}
            </div>
          );

          return (
            <div key={stepConfig.step} className="flex items-center">
              {/* Connecting line before (except for first step) */}
              {index > 0 && (
                <div
                  className={`${compact ? "w-6" : "w-12"} h-0.5 relative overflow-hidden`}
                >
                  {/* Background line */}
                  <div className="absolute inset-0 bg-gray-200" />
                  {/* Animated progress line */}
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#c2365f] to-[#8e1a32]"
                    initial={{ width: "0%" }}
                    animate={{
                      width: isCompleted || isCurrent ? "100%" : "0%",
                    }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  />
                </div>
              )}

              {/* Step content with optional tooltip */}
              {compact ? (
                <Tooltip content={stepConfig.title}>{stepContent}</Tooltip>
              ) : (
                stepContent
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
