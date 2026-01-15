import type {
  Wine,
  UserPreferences,
  WineRecommendation,
  WineType,
  AcidityLevel,
  PairingType,
  SweetnessLevel,
  BodyLevel,
  PriceRange,
  AromaProfile,
} from "../types/wine";

// 가중치 정의
const WEIGHTS = {
  wineType: 30,
  acidity: 15,
  pairing: 20,
  sweetness: 10,
  body: 10,
  priceRange: 10,
  aroma: 5,
} as const;

type PreferenceKey = keyof typeof WEIGHTS;

/**
 * 사용자 선호도 중 null이 아닌 항목들의 총 가중치를 계산
 */
function calculateActiveWeight(preferences: UserPreferences): number {
  let activeWeight = 0;
  const keys: PreferenceKey[] = [
    "wineType",
    "acidity",
    "pairing",
    "sweetness",
    "body",
    "priceRange",
    "aroma",
  ];

  for (const key of keys) {
    if (preferences[key] !== null) {
      activeWeight += WEIGHTS[key];
    }
  }

  return activeWeight;
}

/**
 * null인 선호도의 가중치를 활성화된 항목에 균등 분배하기 위한 배율 계산
 */
function calculateWeightMultiplier(preferences: UserPreferences): number {
  const activeWeight = calculateActiveWeight(preferences);
  if (activeWeight === 0) return 0;
  return 100 / activeWeight;
}

/**
 * Wine과 UserPreferences를 받아 0-100 점수 반환
 */
export function calculateMatchScore(
  wine: Wine,
  preferences: UserPreferences
): number {
  let score = 0;
  const multiplier = calculateWeightMultiplier(preferences);

  // wineType: 30점 (필수 일치)
  if (preferences.wineType !== null) {
    if (wine.type === preferences.wineType) {
      score += WEIGHTS.wineType * multiplier;
    }
  }

  // acidity: 15점
  if (preferences.acidity !== null) {
    if (wine.acidity === preferences.acidity) {
      score += WEIGHTS.acidity * multiplier;
    }
  }

  // pairing: 20점 (배열 중 하나라도 일치 시)
  if (preferences.pairing !== null) {
    if (wine.pairing.includes(preferences.pairing)) {
      score += WEIGHTS.pairing * multiplier;
    }
  }

  // sweetness: 10점
  if (preferences.sweetness !== null) {
    if (wine.sweetness === preferences.sweetness) {
      score += WEIGHTS.sweetness * multiplier;
    }
  }

  // body: 10점
  if (preferences.body !== null) {
    if (wine.body === preferences.body) {
      score += WEIGHTS.body * multiplier;
    }
  }

  // priceRange: 10점
  if (preferences.priceRange !== null) {
    if (wine.priceRange === preferences.priceRange) {
      score += WEIGHTS.priceRange * multiplier;
    }
  }

  // aroma: 5점 (배열 교집합 비율)
  if (preferences.aroma !== null) {
    if (wine.aroma.includes(preferences.aroma)) {
      score += WEIGHTS.aroma * multiplier;
    }
  }

  return Math.round(score);
}

/**
 * 와인 타입 한글 변환
 */
function getWineTypeKorean(type: WineType): string {
  const typeMap: Record<WineType, string> = {
    Red: "레드",
    White: "화이트",
    Sparkling: "스파클링",
  };
  return typeMap[type];
}

/**
 * 산도 레벨 한글 변환
 */
function getAcidityKorean(acidity: AcidityLevel): string {
  const acidityMap: Record<AcidityLevel, string> = {
    High: "높은",
    Medium: "중간",
    Low: "낮은",
  };
  return acidityMap[acidity];
}

/**
 * 페어링 타입 한글 변환
 */
function getPairingKorean(pairing: PairingType): string {
  const pairingMap: Record<PairingType, string> = {
    Meat: "육류",
    Seafood: "해산물",
    Cheese: "치즈",
  };
  return pairingMap[pairing];
}

/**
 * 당도 레벨 한글 변환
 */
function getSweetnessKorean(sweetness: SweetnessLevel): string {
  const sweetnessMap: Record<SweetnessLevel, string> = {
    Dry: "드라이한",
    "Off-Dry": "약간 달콤한",
    Sweet: "달콤한",
  };
  return sweetnessMap[sweetness];
}

/**
 * 바디감 레벨 한글 변환
 */
function getBodyKorean(body: BodyLevel): string {
  const bodyMap: Record<BodyLevel, string> = {
    Light: "가벼운",
    Medium: "중간",
    Full: "묵직한",
  };
  return bodyMap[body];
}

/**
 * 가격대 한글 변환
 */
function getPriceRangeKorean(priceRange: PriceRange): string {
  const priceMap: Record<PriceRange, string> = {
    Budget: "합리적인",
    Mid: "중간",
    Premium: "프리미엄",
    Luxury: "럭셔리",
  };
  return priceMap[priceRange];
}

/**
 * 아로마 프로필 한글 변환
 */
function getAromaKorean(aroma: AromaProfile): string {
  const aromaMap: Record<AromaProfile, string> = {
    Fruity: "과일향",
    Floral: "꽃향",
    Spicy: "스파이시향",
    Earthy: "흙향",
    Oaky: "오크향",
  };
  return aromaMap[aroma];
}

/**
 * 매칭된 이유를 한글 문자열 배열로 반환
 */
export function getMatchReasons(
  wine: Wine,
  preferences: UserPreferences
): string[] {
  const reasons: string[] = [];

  // wineType 매칭
  if (preferences.wineType !== null && wine.type === preferences.wineType) {
    reasons.push(`선호하신 ${getWineTypeKorean(wine.type)} 와인입니다`);
  }

  // acidity 매칭
  if (preferences.acidity !== null && wine.acidity === preferences.acidity) {
    reasons.push(`${getAcidityKorean(wine.acidity)} 산도를 가지고 있습니다`);
  }

  // pairing 매칭
  if (
    preferences.pairing !== null &&
    wine.pairing.includes(preferences.pairing)
  ) {
    reasons.push(`${getPairingKorean(preferences.pairing)}와 잘 어울립니다`);
  }

  // sweetness 매칭
  if (
    preferences.sweetness !== null &&
    wine.sweetness === preferences.sweetness
  ) {
    reasons.push(`${getSweetnessKorean(wine.sweetness)} 맛을 가지고 있습니다`);
  }

  // body 매칭
  if (preferences.body !== null && wine.body === preferences.body) {
    reasons.push(`${getBodyKorean(wine.body)} 바디감을 가지고 있습니다`);
  }

  // priceRange 매칭
  if (
    preferences.priceRange !== null &&
    wine.priceRange === preferences.priceRange
  ) {
    reasons.push(`${getPriceRangeKorean(wine.priceRange)} 가격대입니다`);
  }

  // aroma 매칭
  if (preferences.aroma !== null && wine.aroma.includes(preferences.aroma)) {
    reasons.push(`${getAromaKorean(preferences.aroma)}이 느껴집니다`);
  }

  return reasons;
}

/**
 * wines 배열과 UserPreferences를 받아 WineRecommendation[] 반환 (점수 내림차순 정렬)
 */
export function getRecommendations(
  wines: Wine[],
  preferences: UserPreferences,
  topN: number = 3
): WineRecommendation[] {
  const recommendations: WineRecommendation[] = wines.map((wine) => ({
    wine,
    matchScore: calculateMatchScore(wine, preferences),
    matchReasons: getMatchReasons(wine, preferences),
  }));

  // 점수 내림차순 정렬
  recommendations.sort((a, b) => b.matchScore - a.matchScore);

  // Top N개 반환
  return recommendations.slice(0, topN);
}

/**
 * getRecommendations의 간편 버전 - 상위 3개만 반환
 */
export function getTopRecommendations(
  wines: Wine[],
  preferences: UserPreferences
): WineRecommendation[] {
  return getRecommendations(wines, preferences, 3);
}
