import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import backgroundImage from "./assets/background.jpg";

// Components
import StepIndicator from "./components/StepIndicator";
import QuestionStep from "./components/QuestionStep";
import WineCard from "./components/WineCard";
import WineDetailModal from "./components/WineDetailModal";
import PreferenceSummary from "./components/PreferenceSummary";

// Hooks
import { useWineWizard } from "./hooks/useWineWizard";

// Types
import type {
  Wine,
  WineType,
  AcidityLevel,
  PairingType,
  SweetnessLevel,
  BodyLevel,
  PriceRange,
  AromaProfile,
  SelectionOption,
} from "./types/wine";

// Selection options data
const wineTypeOptions: SelectionOption<WineType>[] = [
  {
    value: "Red",
    label: "레드",
    sublabel: "Red Wine",
    icon: "🍷",
    description: "풍부한 탄닌과 깊은 풍미",
  },
  {
    value: "White",
    label: "화이트",
    sublabel: "White Wine",
    icon: "🥂",
    description: "상큼하고 청량한 맛",
  },
  {
    value: "Sparkling",
    label: "스파클링",
    sublabel: "Sparkling Wine",
    icon: "🍾",
    description: "섬세한 기포의 축제",
  },
];

const acidityOptions: SelectionOption<AcidityLevel>[] = [
  {
    value: "High",
    label: "높음",
    sublabel: "High Acidity",
    icon: "🍋",
    description: "상큼하고 신선한 느낌",
  },
  {
    value: "Medium",
    label: "중간",
    sublabel: "Medium Acidity",
    icon: "🍊",
    description: "균형 잡힌 산미",
  },
  {
    value: "Low",
    label: "낮음",
    sublabel: "Low Acidity",
    icon: "🍯",
    description: "부드럽고 마일드한 맛",
  },
];

const pairingOptions: SelectionOption<PairingType>[] = [
  {
    value: "Meat",
    label: "육류",
    sublabel: "Red Meat & Poultry",
    icon: "🥩",
    description: "스테이크, 갈비, 구이류",
  },
  {
    value: "Seafood",
    label: "해산물",
    sublabel: "Fish & Seafood",
    icon: "🦐",
    description: "생선, 조개, 회",
  },
  {
    value: "Cheese",
    label: "치즈/디저트",
    sublabel: "Cheese & Dessert",
    icon: "🧀",
    description: "치즈 플래터, 디저트류",
  },
];

const sweetnessOptions: SelectionOption<SweetnessLevel>[] = [
  {
    value: "Dry",
    label: "드라이",
    sublabel: "Dry",
    icon: "🏜️",
    description: "당분이 거의 없는 깔끔함",
  },
  {
    value: "Off-Dry",
    label: "오프 드라이",
    sublabel: "Off-Dry",
    icon: "🌿",
    description: "약간의 단맛이 느껴짐",
  },
  {
    value: "Sweet",
    label: "스위트",
    sublabel: "Sweet",
    icon: "🍬",
    description: "달콤하고 풍부한 맛",
  },
];

const bodyOptions: SelectionOption<BodyLevel>[] = [
  {
    value: "Light",
    label: "라이트",
    sublabel: "Light Body",
    icon: "🪶",
    description: "가볍고 산뜻한 질감",
  },
  {
    value: "Medium",
    label: "미디엄",
    sublabel: "Medium Body",
    icon: "⚖️",
    description: "균형 잡힌 무게감",
  },
  {
    value: "Full",
    label: "풀바디",
    sublabel: "Full Body",
    icon: "🏋️",
    description: "묵직하고 진한 질감",
  },
];

const priceRangeOptions: SelectionOption<PriceRange>[] = [
  {
    value: "Budget",
    label: "가성비",
    sublabel: "~3만원",
    icon: "💵",
    description: "합리적인 가격대",
  },
  {
    value: "Mid",
    label: "중간",
    sublabel: "3~7만원",
    icon: "💳",
    description: "품질과 가격의 균형",
  },
  {
    value: "Premium",
    label: "프리미엄",
    sublabel: "7~15만원",
    icon: "💎",
    description: "특별한 날을 위한 선택",
  },
  {
    value: "Luxury",
    label: "럭셔리",
    sublabel: "15만원~",
    icon: "👑",
    description: "최고급 와인",
  },
];

const aromaOptions: SelectionOption<AromaProfile>[] = [
  {
    value: "Fruity",
    label: "과일향",
    sublabel: "Fruity",
    icon: "🍇",
    description: "베리, 체리, 열대과일",
  },
  {
    value: "Floral",
    label: "꽃향",
    sublabel: "Floral",
    icon: "🌸",
    description: "장미, 자스민, 아카시아",
  },
  {
    value: "Spicy",
    label: "스파이시",
    sublabel: "Spicy",
    icon: "🌶️",
    description: "후추, 정향, 시나몬",
  },
  {
    value: "Earthy",
    label: "흙/미네랄",
    sublabel: "Earthy",
    icon: "🌍",
    description: "흙, 버섯, 미네랄",
  },
];

function App() {
  const wizard = useWineWizard();
  const [selectedWine, setSelectedWine] = useState<Wine | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleDetailClick = (wine: Wine) => {
    setSelectedWine(wine);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setTimeout(() => setSelectedWine(null), 300);
  };

  // Get current options based on step
  const getCurrentOptions = () => {
    switch (wizard.currentStep) {
      case "wineType":
        return wineTypeOptions;
      case "acidity":
        return acidityOptions;
      case "pairing":
        return pairingOptions;
      case "sweetness":
        return sweetnessOptions;
      case "body":
        return bodyOptions;
      case "priceRange":
        return priceRangeOptions;
      case "aroma":
        return aromaOptions;
      default:
        return [];
    }
  };

  // Get current selected value
  const getCurrentValue = () => {
    switch (wizard.currentStep) {
      case "wineType":
        return wizard.preferences.wineType;
      case "acidity":
        return wizard.preferences.acidity;
      case "pairing":
        return wizard.preferences.pairing;
      case "sweetness":
        return wizard.preferences.sweetness;
      case "body":
        return wizard.preferences.body;
      case "priceRange":
        return wizard.preferences.priceRange;
      case "aroma":
        return wizard.preferences.aroma;
      default:
        return null;
    }
  };

  // Handle selection
  const handleSelect = (value: unknown) => {
    switch (wizard.currentStep) {
      case "wineType":
        wizard.setPreference("wineType", value as WineType);
        break;
      case "acidity":
        wizard.setPreference("acidity", value as AcidityLevel);
        break;
      case "pairing":
        wizard.setPreference("pairing", value as PairingType);
        break;
      case "sweetness":
        wizard.setPreference("sweetness", value as SweetnessLevel);
        break;
      case "body":
        wizard.setPreference("body", value as BodyLevel);
        break;
      case "priceRange":
        wizard.setPreference("priceRange", value as PriceRange);
        break;
      case "aroma":
        wizard.setPreference("aroma", value as AromaProfile);
        break;
    }
  };

  const currentStepConfig = wizard.stepConfigs.find(
    (s) => s.step === wizard.currentStep
  );

  return (
    <div
      className="w-[1920px] h-[540px] flex overflow-hidden relative"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2c0812]/70 to-[#1a1a1a]/80 z-0"></div>

      {/* Left Panel - Preference Summary (1/3 = 640px) */}
      <div className="relative z-10 w-[640px] h-full border-r border-white/10 bg-black/20">
        <PreferenceSummary
          preferences={wizard.preferences}
          currentStep={wizard.currentStep}
        />
      </div>

      {/* Right Panel - Main Content (2/3 = 1280px) */}
      <div className="relative z-10 flex-1 flex flex-col h-full">
        {/* Header with Step Indicator */}
        <div className="px-10 pt-3">
          <div className="flex items-center justify-between mb-1">
            <motion.h1
              className="text-[#e6b3b3] text-lg font-light"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              Wine Finder
            </motion.h1>
            {!wizard.isResultStep && (
              <motion.button
                className="text-[#888] text-sm hover:text-white transition-colors"
                onClick={wizard.reset}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                처음으로
              </motion.button>
            )}
          </div>
          <StepIndicator
            steps={wizard.stepConfigs.filter((s) => s.step !== "result")}
            currentStep={wizard.currentStep}
            onStepClick={wizard.goToStep}
            compact
          />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex items-center justify-center px-10">
        <AnimatePresence mode="wait">
          {wizard.isResultStep ? (
            // Result Section
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              {wizard.isLoading ? (
                // Loading state
                <div className="flex flex-col items-center justify-center">
                  <motion.div
                    className="w-16 h-16 border-4 border-[#8e1a32] border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <motion.p
                    className="mt-4 text-[#e6b3b3] text-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    당신에게 맞는 와인을 찾고 있습니다...
                  </motion.p>
                </div>
              ) : (
                // Results
                <div className="flex flex-col items-center">
                  <motion.h2
                    className="text-[#e6b3b3] text-base mb-3"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    당신을 위한 추천 와인 Top 3
                  </motion.h2>
                  <div className="flex gap-4 items-end justify-center">
                    {/* 2nd place */}
                    {wizard.recommendations[1] && (
                      <div className="mb-2">
                        <WineCard
                          recommendation={wizard.recommendations[1]}
                          rank={2}
                          delay={0.2}
                          onDetailClick={handleDetailClick}
                        />
                      </div>
                    )}
                    {/* 1st place */}
                    {wizard.recommendations[0] && (
                      <WineCard
                        recommendation={wizard.recommendations[0]}
                        rank={1}
                        delay={0}
                        onDetailClick={handleDetailClick}
                      />
                    )}
                    {/* 3rd place */}
                    {wizard.recommendations[2] && (
                      <div className="mb-2">
                        <WineCard
                          recommendation={wizard.recommendations[2]}
                          rank={3}
                          delay={0.4}
                          onDetailClick={handleDetailClick}
                        />
                      </div>
                    )}
                  </div>
                  <motion.button
                    className="mt-3 px-5 py-1.5 bg-transparent border border-[#8e1a32] text-[#e6b3b3] rounded-lg text-sm hover:bg-[#8e1a32]/20 transition-colors"
                    onClick={wizard.reset}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    다시 추천받기
                  </motion.button>
                </div>
              )}
            </motion.div>
          ) : (
            // Question Steps
            <motion.div
              key={wizard.currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-[900px]"
            >
              <QuestionStep
                step={wizard.currentStep}
                title={currentStepConfig?.title || ""}
                subtitle={currentStepConfig?.subtitle || ""}
                options={getCurrentOptions()}
                selectedValue={getCurrentValue()}
                onSelect={handleSelect}
                onNext={wizard.nextStep}
                onPrev={wizard.prevStep}
                isFirstStep={!wizard.canGoPrev}
                isLastStep={wizard.currentStepIndex === wizard.totalSteps - 2}
              />
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>

      {/* Wine Detail Modal */}
      <WineDetailModal
        wine={selectedWine}
        isOpen={modalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
