import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect, useState } from "react";
import type { Wine, WineRecommendation } from "../types/wine";

interface WineCardProps {
  recommendation: WineRecommendation;
  rank: number; // 1, 2, 3
  onDetailClick?: (wine: Wine) => void;
  delay?: number; // 애니메이션 딜레이
}

// 순위별 색상 및 스타일 설정
const rankStyles = {
  1: {
    color: "#FFD700",
    badgeText: "1st",
    badgeBg: "bg-gradient-to-r from-yellow-400 to-amber-500",
    borderColor: "border-yellow-400",
    width: "w-[200px]",
    imageHeight: "h-20",
    fontSize: "text-base",
  },
  2: {
    color: "#C0C0C0",
    badgeText: "2nd",
    badgeBg: "bg-gradient-to-r from-gray-300 to-gray-400",
    borderColor: "border-gray-300",
    width: "w-[180px]",
    imageHeight: "h-16",
    fontSize: "text-sm",
  },
  3: {
    color: "#CD7F32",
    badgeText: "3rd",
    badgeBg: "bg-gradient-to-r from-amber-600 to-orange-700",
    borderColor: "border-amber-600",
    width: "w-[180px]",
    imageHeight: "h-16",
    fontSize: "text-sm",
  },
} as const;

// 와인 타입별 태그 색상
const wineTypeColors = {
  Red: "bg-red-100 text-red-700",
  White: "bg-amber-50 text-amber-700",
  Sparkling: "bg-pink-100 text-pink-700",
} as const;

// 애니메이션 카운터 훅
function useAnimatedCounter(
  targetValue: number,
  duration: number = 1,
  delay: number = 0
) {
  const [displayValue, setDisplayValue] = useState(0);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => Math.round(latest));

  useEffect(() => {
    const timeout = setTimeout(() => {
      const controls = animate(motionValue, targetValue, {
        duration,
        ease: "easeOut",
      });

      const unsubscribe = rounded.on("change", (latest) => {
        setDisplayValue(latest);
      });

      return () => {
        controls.stop();
        unsubscribe();
      };
    }, delay * 1000);

    return () => clearTimeout(timeout);
  }, [targetValue, duration, delay, motionValue, rounded]);

  return displayValue;
}

export default function WineCard({
  recommendation,
  rank,
  onDetailClick,
  delay = 0,
}: WineCardProps) {
  const { wine, matchScore, matchReasons } = recommendation;
  const style = rankStyles[rank as 1 | 2 | 3] || rankStyles[3];
  const typeColor = wineTypeColors[wine.type];
  const animatedScore = useAnimatedCounter(matchScore, 1, delay + 0.2);

  // 상위 2개의 매칭 이유만 표시
  const displayReasons = matchReasons.slice(0, 2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay,
        ease: "easeOut",
      }}
      whileHover={{
        scale: 1.02,
        transition: { duration: 0.2 },
      }}
      className={`
        ${style.width}
        relative
        bg-white
        rounded-xl
        border-2
        ${style.borderColor}
        shadow-md
        hover:shadow-lg
        overflow-hidden
        cursor-pointer
        transition-shadow
        duration-200
      `}
      onClick={() => onDetailClick?.(wine)}
    >
      {/* 순위 뱃지 */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
          delay: delay + 0.1,
        }}
        className={`
          absolute
          top-2
          right-2
          ${style.badgeBg}
          text-white
          font-bold
          text-xs
          px-2
          py-1
          rounded-full
          shadow-sm
          z-10
        `}
      >
        {style.badgeText}
      </motion.div>

      {/* 카드 컨텐츠 */}
      <div className="p-3">
        {/* 와인 이미지/이모지 영역 */}
        <div
          className={`
            ${style.imageHeight}
            ${rank === 1 ? "text-5xl" : "text-4xl"}
            flex
            items-center
            justify-center
            mb-2
            bg-gradient-to-b
            from-gray-50
            to-gray-100
            rounded-lg
          `}
        >
          {wine.image ? (
            <img
              src={wine.image}
              alt={wine.name}
              className="h-full object-contain"
            />
          ) : (
            <span role="img" aria-label={wine.type}>
              {wine.emoji}
            </span>
          )}
        </div>

        {/* 와인 이름 */}
        <h3 className={`font-bold text-gray-800 ${style.fontSize} mb-0.5 truncate`}>
          {wine.name}
        </h3>

        {/* 와인 영문 이름 */}
        <p className="text-[10px] text-gray-500 mb-2 truncate">
          {wine.englishName}
        </p>

        {/* 와인 타입 태그 */}
        <span
          className={`
            inline-block
            px-2
            py-0.5
            text-[10px]
            font-medium
            rounded-full
            ${typeColor}
            mb-2
          `}
        >
          {wine.type}
        </span>

        {/* 매칭 점수 */}
        <div className="mb-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-gray-500">매칭 점수</span>
            <span
              className="text-sm font-bold"
              style={{ color: style.color }}
            >
              {animatedScore}%
            </span>
          </div>

          {/* 프로그레스 바 */}
          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${matchScore}%` }}
              transition={{
                duration: 1,
                delay: delay + 0.2,
                ease: "easeOut",
              }}
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(to right, ${style.color}99, ${style.color})`,
              }}
            />
          </div>
        </div>

        {/* 매칭 이유 */}
        <div className="space-y-0.5">
          {displayReasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: delay + 0.3 + index * 0.1,
                duration: 0.2,
              }}
              className="flex items-start gap-1"
            >
              <span
                className="text-[10px] mt-0.5"
                style={{ color: style.color }}
              >
                ✓
              </span>
              <span className="text-[10px] text-gray-600 line-clamp-1">
                {reason}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
