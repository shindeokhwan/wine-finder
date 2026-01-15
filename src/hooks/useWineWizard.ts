import { useState, useCallback, useMemo } from "react";
import type {
  WizardStep,
  UserPreferences,
  WineRecommendation,
  StepConfig,
} from "../types/wine";
import { getTopRecommendations } from "../utils/recommendation";
import { wines } from "../data/wines";

// 초기 preferences 상태
const initialPreferences: UserPreferences = {
  wineType: null,
  acidity: null,
  pairing: null,
  sweetness: null,
  body: null,
  priceRange: null,
  aroma: null,
};

// 스텝 순서 정의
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

// 스텝 설정 정의
const STEP_CONFIGS: StepConfig[] = [
  {
    step: "wineType",
    title: "어떤 종류의 와인을 원하시나요?",
    subtitle: "선호하는 와인 타입을 선택해주세요",
    icon: "🍷",
  },
  {
    step: "acidity",
    title: "어떤 산도를 선호하시나요?",
    subtitle: "와인의 산뜻함 정도를 선택해주세요",
    icon: "🍋",
  },
  {
    step: "pairing",
    title: "어떤 음식과 함께 드실 건가요?",
    subtitle: "함께 즐길 음식을 선택해주세요",
    icon: "🍽️",
  },
  {
    step: "sweetness",
    title: "단맛은 어느 정도가 좋으신가요?",
    subtitle: "선호하는 당도를 선택해주세요",
    icon: "🍯",
  },
  {
    step: "body",
    title: "바디감은 어느 정도가 좋으신가요?",
    subtitle: "와인의 무게감을 선택해주세요",
    icon: "💪",
  },
  {
    step: "priceRange",
    title: "가격대는 어느 정도로 생각하시나요?",
    subtitle: "예산에 맞는 가격대를 선택해주세요",
    icon: "💰",
  },
  {
    step: "aroma",
    title: "어떤 향을 선호하시나요?",
    subtitle: "좋아하는 향 프로필을 선택해주세요",
    icon: "🌸",
  },
  {
    step: "result",
    title: "추천 와인",
    subtitle: "당신을 위한 완벽한 와인을 찾았습니다",
    icon: "✨",
  },
];

export interface UseWineWizardReturn {
  // 현재 상태
  currentStep: WizardStep;
  preferences: UserPreferences;
  recommendations: WineRecommendation[];
  isLoading: boolean;

  // 스텝 설정
  stepConfigs: StepConfig[];
  currentStepIndex: number;
  totalSteps: number;
  progress: number; // 0-100

  // 액션
  setPreference: <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: WizardStep) => void;
  calculateRecommendations: () => void;
  reset: () => void;

  // 유틸리티
  canGoNext: boolean;
  canGoPrev: boolean;
  isResultStep: boolean;
}

export function useWineWizard(): UseWineWizardReturn {
  // 상태 관리
  const [currentStep, setCurrentStep] = useState<WizardStep>("wineType");
  const [preferences, setPreferences] =
    useState<UserPreferences>(initialPreferences);
  const [recommendations, setRecommendations] = useState<WineRecommendation[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(false);

  // 현재 스텝 인덱스
  const currentStepIndex = useMemo(
    () => STEP_ORDER.indexOf(currentStep),
    [currentStep]
  );

  // 총 스텝 수
  const totalSteps = STEP_ORDER.length;

  // 진행률 (0-100)
  const progress = useMemo(() => {
    if (totalSteps <= 1) return 0;
    return (currentStepIndex / (totalSteps - 1)) * 100;
  }, [currentStepIndex, totalSteps]);

  // 결과 스텝인지 확인
  const isResultStep = currentStep === "result";

  // 현재 스텝의 선택이 완료되었는지 확인
  const canGoNext = useMemo(() => {
    if (isResultStep) return false;

    // result 스텝이 아닌 경우 해당 preference가 선택되었는지 확인
    const currentPreferenceKey = currentStep as keyof UserPreferences;
    return preferences[currentPreferenceKey] !== null;
  }, [currentStep, preferences, isResultStep]);

  // 이전 스텝으로 갈 수 있는지 확인
  const canGoPrev = currentStepIndex > 0;

  // preference 설정
  const setPreference = useCallback(
    <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
      setPreferences((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    []
  );

  // 다음 스텝으로 이동
  const nextStep = useCallback(() => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < totalSteps) {
      const nextStepValue = STEP_ORDER[nextIndex];
      setCurrentStep(nextStepValue);

      // result 스텝으로 이동하면 자동으로 추천 계산
      if (nextStepValue === "result") {
        setIsLoading(true);
        setTimeout(() => {
          const results = getTopRecommendations(wines, preferences);
          setRecommendations(results);
          setIsLoading(false);
        }, 500);
      }
    }
  }, [currentStepIndex, totalSteps, preferences]);

  // 이전 스텝으로 이동
  const prevStep = useCallback(() => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(STEP_ORDER[prevIndex]);
    }
  }, [currentStepIndex]);

  // 특정 스텝으로 이동 (완료된 스텝만)
  const goToStep = useCallback(
    (step: WizardStep) => {
      const targetIndex = STEP_ORDER.indexOf(step);
      // 현재 스텝 이하의 스텝만 이동 가능 (완료된 스텝)
      if (targetIndex >= 0 && targetIndex <= currentStepIndex) {
        setCurrentStep(step);
      }
    },
    [currentStepIndex]
  );

  // 추천 계산
  const calculateRecommendations = useCallback(() => {
    setIsLoading(true);

    // 500ms 딜레이 후 계산
    setTimeout(() => {
      const results = getTopRecommendations(wines, preferences);
      setRecommendations(results);
      setIsLoading(false);
    }, 500);
  }, [preferences]);

  // 리셋
  const reset = useCallback(() => {
    setCurrentStep("wineType");
    setPreferences(initialPreferences);
    setRecommendations([]);
    setIsLoading(false);
  }, []);

  return {
    // 현재 상태
    currentStep,
    preferences,
    recommendations,
    isLoading,

    // 스텝 설정
    stepConfigs: STEP_CONFIGS,
    currentStepIndex,
    totalSteps,
    progress,

    // 액션
    setPreference,
    nextStep,
    prevStep,
    goToStep,
    calculateRecommendations,
    reset,

    // 유틸리티
    canGoNext,
    canGoPrev,
    isResultStep,
  };
}

export default useWineWizard;
