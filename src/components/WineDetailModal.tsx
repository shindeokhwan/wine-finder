import { motion, AnimatePresence } from "motion/react";
import type { Wine } from "../types/wine";

interface WineDetailModalProps {
  wine: Wine | null;
  isOpen: boolean;
  onClose: () => void;
}

const getWineTypeLabel = (type: string) => {
  switch (type) {
    case "Red":
      return "레드 와인";
    case "White":
      return "화이트 와인";
    case "Sparkling":
      return "스파클링 와인";
    default:
      return type;
  }
};

const getWineTypeStyles = (type: string) => {
  switch (type) {
    case "Red":
      return "bg-red-500/20 text-red-200 border-red-400/30";
    case "White":
      return "bg-amber-500/20 text-amber-200 border-amber-400/30";
    case "Sparkling":
      return "bg-emerald-500/20 text-emerald-200 border-emerald-400/30";
    default:
      return "bg-gray-500/20 text-gray-200 border-gray-400/30";
  }
};

export default function WineDetailModal({
  wine,
  isOpen,
  onClose,
}: WineDetailModalProps) {
  if (!wine) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const infoItems = [
    { label: "원산지", value: wine.origin },
    { label: "지역", value: wine.region },
    { label: "포도 품종", value: wine.grape },
    { label: "알코올", value: wine.alcoholContent },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleOverlayClick}
        >
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal Container - 더 작고 컴팩트하게 */}
          <motion.div
            className="relative w-full max-w-[700px] h-[420px] overflow-hidden rounded-xl shadow-2xl mx-4"
            style={{
              background: `linear-gradient(135deg, ${wine.color}15 0%, ${wine.color}08 50%, rgba(0,0,0,0.95) 100%)`,
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-2 right-2 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors"
              aria-label="닫기"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Content - 3컬럼 레이아웃 */}
            <div className="flex h-full">
              {/* Left Column - Image */}
              <div className="w-[140px] flex-shrink-0 flex flex-col items-center justify-center p-3 border-r border-white/10">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-2"
                  style={{
                    background: `radial-gradient(circle, ${wine.color}30, ${wine.color}10)`,
                    boxShadow: `0 0 30px ${wine.color}20`,
                  }}
                >
                  {wine.image ? (
                    <img
                      src={wine.image}
                      alt={wine.name}
                      className="w-14 h-14 object-contain"
                    />
                  ) : (
                    <span className="text-4xl">{wine.emoji}</span>
                  )}
                </div>

                {/* Wine Type Tag */}
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${getWineTypeStyles(wine.type)}`}
                >
                  {getWineTypeLabel(wine.type)}
                </span>
              </div>

              {/* Middle Column - Info */}
              <div className="w-[260px] flex-shrink-0 p-4 border-r border-white/10 overflow-y-auto">
                {/* Wine Name */}
                <div className="mb-3">
                  <h2 className="text-base font-bold text-white mb-0.5">
                    {wine.name}
                  </h2>
                  <p className="text-xs text-white/60">{wine.englishName}</p>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-1.5 mb-3">
                  {infoItems.map((item) => (
                    <div
                      key={item.label}
                      className="bg-white/5 rounded-md px-2 py-1.5"
                    >
                      <span className="text-[9px] text-white/40 uppercase tracking-wider">
                        {item.label}
                      </span>
                      <p className="text-[10px] text-white/90 font-medium">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Extra Info */}
                <div className="flex gap-1.5">
                  <div className="flex-1 bg-white/5 rounded-md px-2 py-1.5">
                    <span className="text-[9px] text-white/40 uppercase tracking-wider">
                      서빙 온도
                    </span>
                    <p className="text-[10px] text-white/90 font-medium">
                      {wine.servingTemp}
                    </p>
                  </div>
                  {wine.decantingTime && (
                    <div className="flex-1 bg-white/5 rounded-md px-2 py-1.5">
                      <span className="text-[9px] text-white/40 uppercase tracking-wider">
                        디캔팅
                      </span>
                      <p className="text-[10px] text-white/90 font-medium">
                        {wine.decantingTime}
                      </p>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="mt-3">
                  <p className="text-[10px] text-white/50 leading-relaxed line-clamp-4">
                    {wine.description}
                  </p>
                </div>
              </div>

              {/* Right Column - Tasting Notes */}
              <div className="flex-1 p-4 overflow-y-auto">
                <h3 className="text-xs font-semibold text-white/80 mb-3">
                  테이스팅 노트
                </h3>

                {/* Nose */}
                <div className="mb-3">
                  <span className="text-[9px] text-white/40 uppercase tracking-wider">
                    Nose (향)
                  </span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {wine.tastingNotes.nose.map((note, index) => (
                      <span
                        key={index}
                        className="px-1.5 py-0.5 bg-purple-500/20 text-purple-200 text-[9px] rounded-full border border-purple-400/20"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Palate */}
                <div className="mb-3">
                  <span className="text-[9px] text-white/40 uppercase tracking-wider">
                    Palate (맛)
                  </span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {wine.tastingNotes.palate.map((note, index) => (
                      <span
                        key={index}
                        className="px-1.5 py-0.5 bg-rose-500/20 text-rose-200 text-[9px] rounded-full border border-rose-400/20"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Finish */}
                <div>
                  <span className="text-[9px] text-white/40 uppercase tracking-wider">
                    Finish (여운)
                  </span>
                  <p className="text-[10px] text-white/70 mt-1 leading-relaxed">
                    {wine.tastingNotes.finish}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
