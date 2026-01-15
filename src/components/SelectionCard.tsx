import { motion } from "motion/react";
import type { SelectionOption } from "../types/wine";

interface SelectionCardProps<T> {
  option: SelectionOption<T>;
  isSelected: boolean;
  onClick: (value: T) => void;
  size?: "small" | "medium" | "large";
}

const sizeClasses = {
  small: {
    container: "w-[120px] h-[120px]",
    icon: "text-xl",
    label: "text-xs",
    sublabel: "text-[10px]",
    description: "text-[9px]",
  },
  medium: {
    container: "w-full h-[140px]",
    icon: "text-2xl",
    label: "text-sm",
    sublabel: "text-xs",
    description: "text-[10px]",
  },
  large: {
    container: "w-[180px] h-[180px]",
    icon: "text-4xl",
    label: "text-base",
    sublabel: "text-sm",
    description: "text-xs",
  },
};

function SelectionCard<T>({
  option,
  isSelected,
  onClick,
  size = "medium",
}: SelectionCardProps<T>) {
  const sizes = sizeClasses[size];

  return (
    <motion.button
      type="button"
      onClick={() => onClick(option.value)}
      className={`
        ${sizes.container}
        relative flex flex-col items-center justify-between
        p-4 rounded-xl cursor-pointer
        border transition-colors duration-200
        ${
          isSelected
            ? "bg-[#8e1a32]/30 border-[#8e1a32]"
            : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
        }
      `}
      whileHover={{ scale: isSelected ? 1 : 1.02 }}
      whileTap={{ scale: 0.98 }}
      animate={
        isSelected
          ? {
              scale: [1, 1.05, 1],
              transition: { duration: 0.3 },
            }
          : {}
      }
    >
      {/* Check mark for selected state */}
      {isSelected && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-2 right-2 w-5 h-5 bg-[#8e1a32] rounded-full flex items-center justify-center"
        >
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </motion.div>
      )}

      {/* Icon */}
      <div className={`${sizes.icon} mt-2`}>{option.icon}</div>

      {/* Label & Sublabel */}
      <div className="flex flex-col items-center gap-0.5">
        <span className={`${sizes.label} font-semibold text-white`}>
          {option.label}
        </span>
        {option.sublabel && (
          <span className={`${sizes.sublabel} text-white/60`}>
            {option.sublabel}
          </span>
        )}
      </div>

      {/* Description */}
      <p
        className={`${sizes.description} text-white/50 text-center leading-tight px-1`}
      >
        {option.description}
      </p>
    </motion.button>
  );
}

export default SelectionCard;
