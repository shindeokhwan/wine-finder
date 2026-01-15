import { motion, AnimatePresence } from "motion/react";
import type { UserPreferences, WizardStep } from "../types/wine";

// 각 preference key에 대한 메타 정보
const PREFERENCE_META: Record<
  keyof UserPreferences,
  { step: WizardStep; label: string; icon: string }
> = {
  wineType: { step: "wineType", label: "와인 종류", icon: "🍷" },
  acidity: { step: "acidity", label: "산도", icon: "🍋" },
  pairing: { step: "pairing", label: "페어링", icon: "🍽️" },
  sweetness: { step: "sweetness", label: "당도", icon: "🍯" },
  body: { step: "body", label: "바디감", icon: "💪" },
  priceRange: { step: "priceRange", label: "가격대", icon: "💰" },
  aroma: { step: "aroma", label: "향", icon: "🌸" },
};

// Value를 한글 라벨로 변환
const VALUE_LABELS: Record<string, string> = {
  // Wine Type
  Red: "레드",
  White: "화이트",
  Sparkling: "스파클링",
  // Acidity
  High: "높음",
  Medium: "중간",
  Low: "낮음",
  // Pairing
  Meat: "육류",
  Seafood: "해산물",
  Cheese: "치즈/디저트",
  // Sweetness
  Dry: "드라이",
  "Off-Dry": "오프 드라이",
  Sweet: "스위트",
  // Body
  Light: "라이트",
  Full: "풀바디",
  // Price Range
  Budget: "가성비",
  Mid: "중간",
  Premium: "프리미엄",
  Luxury: "럭셔리",
  // Aroma
  Fruity: "과일향",
  Floral: "꽃향",
  Spicy: "스파이시",
  Earthy: "흙/미네랄",
  Oaky: "오크",
};

interface PreferenceSummaryProps {
  preferences: UserPreferences;
  currentStep: WizardStep;
}

export default function PreferenceSummary({
  preferences,
  currentStep,
}: PreferenceSummaryProps) {
  const preferenceKeys = Object.keys(PREFERENCE_META) as (keyof UserPreferences)[];

  // 선택된 항목들만 필터링
  const selectedPreferences = preferenceKeys.filter(
    (key) => preferences[key] !== null
  );

  return (
    <div className="h-full flex flex-col py-3 px-4">
      {/* 헤더 */}
      <motion.div
        className="mb-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-[#e6b3b3] text-sm font-medium">
          나의 취향
        </h2>
        <p className="text-white/40 text-[10px]">
          선택한 항목이 여기에 표시됩니다
        </p>
      </motion.div>

      {/* 선택 항목 리스트 */}
      <div className="flex-1 space-y-1">
        <AnimatePresence mode="popLayout">
          {selectedPreferences.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-white/30 text-xs text-center py-4"
            >
              아직 선택한 항목이 없습니다
            </motion.div>
          ) : (
            selectedPreferences.map((key, index) => {
              const meta = PREFERENCE_META[key];
              const value = preferences[key];
              const valueLabel = value ? VALUE_LABELS[value] || value : "";
              const isCurrent = meta.step === currentStep;

              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.03 }}
                  className={`
                    flex items-center gap-2 px-2.5 py-1.5 rounded-md
                    ${isCurrent
                      ? "bg-[#8e1a32]/40 border border-[#8e1a32]"
                      : "bg-white/5 border border-white/10"
                    }
                  `}
                >
                  {/* 아이콘 */}
                  <span className="text-base">{meta.icon}</span>

                  {/* 내용 */}
                  <div className="flex-1 min-w-0 flex items-center gap-2">
                    <p className="text-white/50 text-[10px] w-12 shrink-0">{meta.label}</p>
                    <p className="text-white text-xs font-medium truncate">
                      {valueLabel}
                    </p>
                  </div>

                  {/* 체크 표시 */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-4 h-4 rounded-full bg-[#8e1a32] flex items-center justify-center"
                  >
                    <svg
                      className="w-2.5 h-2.5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </motion.div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      {/* 진행 상태 */}
      <div className="mt-2 pt-2 border-t border-white/10">
        <div className="flex justify-between text-[10px] text-white/40 mb-1">
          <span>진행률</span>
          <span>{selectedPreferences.length} / 7</span>
        </div>
        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#8e1a32] to-[#c23c5a] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(selectedPreferences.length / 7) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </div>
  );
}
