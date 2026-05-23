import type {
  Category,
  Companion,
  Season,
  TripDuration,
  TripType,
} from "@/types/packing";

export interface CatalogItem {
  name: string;
  category: Category;
  /** Always included */
  essential?: boolean;
  tripTypes?: TripType[];
  seasons?: Season[];
  durations?: TripDuration[];
  companions?: Companion[];
}

export const PACKING_CATALOG: CatalogItem[] = [
  // Documents - essential
  { name: "신분증/여권", category: "documents", essential: true },
  { name: "항공권/교통 예약 확인", category: "documents", essential: true },
  { name: "숙소 예약 확인", category: "documents", essential: true },
  { name: "여행자 보험 서류", category: "documents", tripTypes: ["hiking", "beach"] },
  { name: "비자/입국 서류", category: "documents", durations: ["medium", "long"] },
  { name: "명함", category: "documents", tripTypes: ["business"] },
  { name: "출장 일정표", category: "documents", tripTypes: ["business"] },

  // Electronics - essential
  { name: "휴대폰", category: "electronics", essential: true },
  { name: "충전기", category: "electronics", essential: true },
  { name: "보조배터리", category: "electronics", essential: true },
  { name: "이어폰", category: "electronics" },
  { name: "노트북", category: "electronics", tripTypes: ["business"] },
  { name: "노트북 충전기", category: "electronics", tripTypes: ["business"] },
  { name: "카메라", category: "electronics", tripTypes: ["leisure", "city", "beach", "hiking"] },
  { name: "멀티탭", category: "electronics", companions: ["family", "couple", "friends"] },
  { name: "포터블 스피커", category: "electronics", tripTypes: ["beach", "leisure"] },

  // Toiletries - essential
  { name: "칫솔/치약", category: "toiletries", essential: true },
  { name: "샴푸/린스 (여행용)", category: "toiletries", essential: true },
  { name: "바디워시", category: "toiletries", essential: true },
  { name: "수건", category: "toiletries" },
  { name: "선크림", category: "toiletries", seasons: ["spring", "summer"], tripTypes: ["beach", "leisure", "hiking"] },
  { name: "모기퇴치제", category: "toiletries", seasons: ["summer"], tripTypes: ["hiking", "beach"] },
  { name: "면도기", category: "toiletries" },
  { name: "스킨케어/로션", category: "toiletries" },
  { name: "립밤", category: "toiletries", seasons: ["fall", "winter"] },
  { name: "손소독제", category: "toiletries", companions: ["family"] },
  { name: "여성용품", category: "toiletries" },

  // Clothing - essential base
  { name: "속옷", category: "clothing", essential: true },
  { name: "양말", category: "clothing", essential: true },
  { name: "잠옷", category: "clothing", essential: true },
  { name: "티셔츠", category: "clothing", essential: true },
  { name: "바지/청바지", category: "clothing", essential: true },
  { name: "외투/자켓", category: "clothing", seasons: ["fall", "winter", "spring"] },
  { name: "패딩/두꺼운 코트", category: "clothing", seasons: ["winter"] },
  { name: "장갑/목도리", category: "clothing", seasons: ["winter"] },
  { name: "반팔/민소매", category: "clothing", seasons: ["summer"] },
  { name: "반바지", category: "clothing", seasons: ["summer"], tripTypes: ["beach", "leisure", "city"] },
  { name: "수영복", category: "clothing", tripTypes: ["beach"], seasons: ["summer"] },
  { name: "비치웨어/커버업", category: "clothing", tripTypes: ["beach"] },
  { name: "등산화", category: "clothing", tripTypes: ["hiking"] },
  { name: "등산 바지", category: "clothing", tripTypes: ["hiking"] },
  { name: "방풍/방수 자켓", category: "clothing", tripTypes: ["hiking"], seasons: ["fall", "spring"] },
  { name: "정장/블레이저", category: "clothing", tripTypes: ["business"] },
  { name: "구두/로퍼", category: "clothing", tripTypes: ["business"] },
  { name: "운동화", category: "clothing", tripTypes: ["city", "leisure", "hiking"] },
  { name: "샌들/슬리퍼", category: "clothing", tripTypes: ["beach", "leisure"] },
  { name: "모자/캡", category: "clothing", seasons: ["summer"], tripTypes: ["beach", "hiking", "city"] },
  { name: "선글라스", category: "clothing", seasons: ["summer", "spring"] },
  { name: "우산/우비", category: "clothing", seasons: ["spring", "summer"] },
  { name: "추가 속옷/양말", category: "clothing", durations: ["medium", "long"] },
  { name: "세탁팩/빨래봉투", category: "clothing", durations: ["long"] },

  // Other
  { name: "지갑/현금", category: "other", essential: true },
  { name: "상비약", category: "other", essential: true },
  { name: "물티슈", category: "other" },
  { name: "에코백/접이식 가방", category: "other", tripTypes: ["city", "leisure"] },
  { name: "배낭", category: "other", tripTypes: ["hiking", "city"] },
  { name: "등산 스틱", category: "other", tripTypes: ["hiking"] },
  { name: "텐트/침낭", category: "other", tripTypes: ["hiking"], durations: ["medium", "long"] },
  { name: "간식/에너지바", category: "other", tripTypes: ["hiking", "leisure"] },
  { name: "물병", category: "other", tripTypes: ["hiking", "beach", "city"] },
  { name: "도어락/안전 장치", category: "other", companions: ["solo"] },
  { name: "아이용품/기저귀", category: "other", companions: ["family"] },
  { name: "장난감/놀이도구", category: "other", companions: ["family"] },
  { name: "커플 기념품용 가방", category: "other", companions: ["couple"], tripTypes: ["leisure", "city"] },
  { name: "간식/공유 음식", category: "other", companions: ["friends"] },
  { name: "보드게임·카드게임", category: "other", companions: ["friends"], tripTypes: ["leisure", "city"] },
  { name: "공용 의약품 키트", category: "other", companions: ["friends", "family"] },
  { name: "비치 타월", category: "other", tripTypes: ["beach"] },
  { name: "스노클/수경", category: "other", tripTypes: ["beach"] },
  { name: "노트/펜", category: "other", tripTypes: ["business"] },
];
