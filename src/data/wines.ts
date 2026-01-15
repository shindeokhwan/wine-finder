import type { Wine } from "../types/wine";

// Wine images
import cabernetSauvignonImage from "../assets/cabernet-sauvignon.jpg";
import pinotNoirImage from "../assets/pinot-noir.jpg";
import chardonnayImage from "../assets/chardonnay.jpg";
import sauvignonBlancImage from "../assets/sauvignon-blanc.jpg";
import moscatoDastiImage from "../assets/moscato-dasti.jpg";

export const wines: Wine[] = [
  {
    id: "cabernet-sauvignon",
    name: "카베르네 소비뇽",
    englishName: "Cabernet Sauvignon",
    type: "Red",
    acidity: "Medium",
    pairing: ["Meat", "Cheese"],
    sweetness: "Dry",
    body: "Full",
    priceRange: "Premium",
    aroma: ["Fruity", "Oaky", "Spicy"],

    description:
      "카베르네 소비뇽은 세계에서 가장 널리 재배되는 레드 와인 품종입니다. 풍부한 타닌과 블랙커런트, 삼나무 향이 특징이며, 오크 숙성을 통해 복합적인 풍미를 발전시킵니다.",
    origin: "프랑스",
    region: "보르도 (Bordeaux)",
    grape: "카베르네 소비뇽 100%",
    alcoholContent: "13.5-15%",
    servingTemp: "16-18°C",
    decantingTime: "1-2시간",
    vintage: "2019",

    tastingNotes: {
      nose: ["블랙커런트", "삼나무", "바닐라", "피망", "담배잎"],
      palate: ["블랙체리", "자두", "초콜릿", "견고한 타닌"],
      finish: "길고 우아한 여운, 스파이시한 오크와 과일 향이 지속",
    },

    image: cabernetSauvignonImage,
    emoji: "🍷",
    color: "#722F37",
  },
  {
    id: "pinot-noir",
    name: "피노 누아",
    englishName: "Pinot Noir",
    type: "Red",
    acidity: "High",
    pairing: ["Meat", "Cheese", "Seafood"],
    sweetness: "Dry",
    body: "Light",
    priceRange: "Premium",
    aroma: ["Fruity", "Earthy", "Floral"],

    description:
      "피노 누아는 섬세하고 우아한 레드 와인을 만드는 품종입니다. 재배가 까다롭지만, 뛰어난 떼루아르에서 자란 피노 누아는 세계 최고의 와인으로 평가받습니다.",
    origin: "프랑스",
    region: "부르고뉴 (Burgundy)",
    grape: "피노 누아 100%",
    alcoholContent: "12-14%",
    servingTemp: "14-16°C",
    decantingTime: "30분-1시간",
    vintage: "2020",

    tastingNotes: {
      nose: ["라즈베리", "체리", "장미", "버섯", "습한 낙엽"],
      palate: ["딸기", "크랜베리", "흙내음", "실키한 타닌"],
      finish: "부드럽고 길게 이어지는 여운, 과일과 미네랄 뉘앙스",
    },

    image: pinotNoirImage,
    emoji: "🍷",
    color: "#A52A2A",
  },
  {
    id: "chardonnay",
    name: "샤르도네",
    englishName: "Chardonnay",
    type: "White",
    acidity: "Medium",
    pairing: ["Seafood", "Cheese"],
    sweetness: "Dry",
    body: "Full",
    priceRange: "Mid",
    aroma: ["Fruity", "Oaky", "Floral"],

    description:
      "샤르도네는 가장 인기 있는 화이트 와인 품종으로, 떼루아르와 양조 방식에 따라 다양한 스타일을 보여줍니다. 오크 숙성 시 버터리하고 크리미한 질감이 특징입니다.",
    origin: "프랑스",
    region: "부르고뉴 (Burgundy)",
    grape: "샤르도네 100%",
    alcoholContent: "13-14.5%",
    servingTemp: "10-12°C",
    decantingTime: "불필요",
    vintage: "2021",

    tastingNotes: {
      nose: ["청사과", "레몬", "바닐라", "버터", "헤이즐넛"],
      palate: ["망고", "파인애플", "크리미한 질감", "미네랄"],
      finish: "풍부하고 길게 이어지는 버터리한 여운",
    },

    image: chardonnayImage,
    emoji: "🥂",
    color: "#F7E7CE",
  },
  {
    id: "sauvignon-blanc",
    name: "소비뇽 블랑",
    englishName: "Sauvignon Blanc",
    type: "White",
    acidity: "High",
    pairing: ["Seafood", "Cheese"],
    sweetness: "Dry",
    body: "Light",
    priceRange: "Budget",
    aroma: ["Fruity", "Floral"],

    description:
      "소비뇽 블랑은 상쾌하고 산뜻한 화이트 와인입니다. 풀 향과 시트러스, 열대 과일의 아로마가 특징이며, 여름철 시원하게 마시기 좋은 와인입니다.",
    origin: "뉴질랜드",
    region: "말버러 (Marlborough)",
    grape: "소비뇽 블랑 100%",
    alcoholContent: "12-13%",
    servingTemp: "8-10°C",

    tastingNotes: {
      nose: ["자몽", "패션프루트", "풀향", "구스베리", "허브"],
      palate: ["라임", "청사과", "미네랄", "상쾌한 산도"],
      finish: "깔끔하고 상쾌한 여운, 시트러스 뉘앙스",
    },

    image: sauvignonBlancImage,
    emoji: "🥂",
    color: "#FFFACD",
  },
  {
    id: "moscato-dasti",
    name: "모스카토 다스티",
    englishName: "Moscato d'Asti",
    type: "Sparkling",
    acidity: "Low",
    pairing: ["Cheese"],
    sweetness: "Sweet",
    body: "Light",
    priceRange: "Budget",
    aroma: ["Fruity", "Floral"],

    description:
      "모스카토 다스티는 이탈리아 피에몬테 지역의 달콤한 스파클링 와인입니다. 낮은 알코올 도수와 섬세한 기포, 꽃과 과일의 향기가 매력적입니다.",
    origin: "이탈리아",
    region: "피에몬테 (Piedmont)",
    grape: "모스카토 비앙코 (Moscato Bianco) 100%",
    alcoholContent: "5-6.5%",
    servingTemp: "6-8°C",

    tastingNotes: {
      nose: ["복숭아", "오렌지 꽃", "아카시아", "꿀", "살구"],
      palate: ["백포도", "배", "달콤한 꿀", "섬세한 기포"],
      finish: "가볍고 달콤한 여운, 신선한 과일 향",
    },

    image: moscatoDastiImage,
    emoji: "🍾",
    color: "#FFF8DC",
  },
  {
    id: "riesling",
    name: "리슬링",
    englishName: "Riesling",
    type: "White",
    acidity: "High",
    pairing: ["Seafood", "Cheese"],
    sweetness: "Off-Dry",
    body: "Light",
    priceRange: "Mid",
    aroma: ["Fruity", "Floral"],

    description:
      "리슬링은 독일을 대표하는 화이트 와인 품종입니다. 높은 산도와 함께 꽃, 과일, 미네랄의 복합적인 아로마를 보여주며, 장기 숙성 잠재력이 뛰어납니다.",
    origin: "독일",
    region: "모젤 (Mosel)",
    grape: "리슬링 100%",
    alcoholContent: "8-12%",
    servingTemp: "8-10°C",

    tastingNotes: {
      nose: ["청사과", "라임", "흰 꽃", "꿀", "페트롤"],
      palate: ["복숭아", "살구", "높은 산도", "미네랄"],
      finish: "길고 상쾌한 여운, 미네랄과 감귤류 뉘앙스",
    },

    emoji: "🥂",
    color: "#F0FFF0",
  },
  {
    id: "merlot",
    name: "메를로",
    englishName: "Merlot",
    type: "Red",
    acidity: "Medium",
    pairing: ["Meat", "Cheese"],
    sweetness: "Dry",
    body: "Medium",
    priceRange: "Mid",
    aroma: ["Fruity", "Oaky", "Earthy"],

    description:
      "메를로는 부드럽고 풍성한 과일 향이 특징인 레드 와인입니다. 카베르네 소비뇽보다 타닌이 부드러워 와인 입문자에게 추천되며, 다양한 음식과 잘 어울립니다.",
    origin: "프랑스",
    region: "보르도 (Bordeaux) - 생테밀리옹",
    grape: "메를로 100%",
    alcoholContent: "13-14.5%",
    servingTemp: "16-18°C",
    decantingTime: "30분-1시간",
    vintage: "2020",

    tastingNotes: {
      nose: ["자두", "블랙체리", "바이올렛", "초콜릿", "허브"],
      palate: ["블루베리", "라즈베리", "벨벳 같은 타닌", "바닐라"],
      finish: "부드럽고 중간 길이의 여운, 과일과 스파이스",
    },

    emoji: "🍷",
    color: "#8B0000",
  },
  {
    id: "prosecco",
    name: "프로세코",
    englishName: "Prosecco",
    type: "Sparkling",
    acidity: "Medium",
    pairing: ["Seafood", "Cheese"],
    sweetness: "Dry",
    body: "Light",
    priceRange: "Budget",
    aroma: ["Fruity", "Floral"],

    description:
      "프로세코는 이탈리아 베네토 지역의 상쾌한 스파클링 와인입니다. 샴페인보다 가볍고 과일 향이 풍부하며, 아페리티프로 인기 있습니다.",
    origin: "이탈리아",
    region: "베네토 (Veneto)",
    grape: "글레라 (Glera) 100%",
    alcoholContent: "11-12%",
    servingTemp: "6-8°C",

    tastingNotes: {
      nose: ["청사과", "배", "흰 꽃", "아몬드", "시트러스"],
      palate: ["복숭아", "멜론", "상쾌한 기포", "크리미한 질감"],
      finish: "깔끔하고 상쾌한 여운, 과일 향이 지속",
    },

    emoji: "🍾",
    color: "#FAFAD2",
  },
  {
    id: "champagne",
    name: "샴페인",
    englishName: "Champagne",
    type: "Sparkling",
    acidity: "High",
    pairing: ["Seafood", "Cheese"],
    sweetness: "Dry",
    body: "Medium",
    priceRange: "Luxury",
    aroma: ["Fruity", "Floral", "Oaky"],

    description:
      "샴페인은 프랑스 샹파뉴 지역에서만 생산되는 최고급 스파클링 와인입니다. 전통 방식(메토드 트라디시오넬)으로 제조되며, 섬세한 기포와 복합적인 풍미가 특징입니다.",
    origin: "프랑스",
    region: "샹파뉴 (Champagne)",
    grape: "샤르도네, 피노 누아, 피노 뫼니에 블렌드",
    alcoholContent: "12-12.5%",
    servingTemp: "8-10°C",
    vintage: "Non-Vintage",

    tastingNotes: {
      nose: ["브리오슈", "아몬드", "시트러스", "사과", "토스트"],
      palate: ["레몬", "청사과", "섬세한 기포", "미네랄", "견과류"],
      finish: "길고 우아한 여운, 크리미하면서도 상쾌한 뉘앙스",
    },

    emoji: "🍾",
    color: "#F5F5DC",
  },
];

export default wines;
