export type HotelFeatureKey =
  | "cctv"
  | "staff24"
  | "nightSupervisor"
  | "separateVentilation"
  | "largeBreed"
  | "medicalReady"
  | "isolationRoom"
  | "noMixedPlay"
  | "exerciseYard"
  | "dailyReport"
  | "noCallPolicy"
  | "vaccinationCheck"
  | "emergencyTransport";

export type DemoHotel = {
  id: string;
  name: string;
  region: string;
  district: string;
  lat: number;
  lng: number;
  pricePerNightWon: number;
  trustScore: number; // 0..100
  evidenceCount: number;
  sizeAccepted: Array<"Small" | "Medium" | "Large" | "Giant">;
  goodFor: Array<"Anxious" | "Reactive" | "Senior" | "High-energy">;
  verifiedAt: string; // YYYY-MM-DD
  verification: string;
  summary: string;
  inquiry: string;
  restrictions: string[];
  features: HotelFeatureKey[];
};

export const FEATURE_LABEL: Record<HotelFeatureKey, string> = {
  cctv: "실시간 CCTV",
  staff24: "24시간 상주 인력",
  nightSupervisor: "야간 관리자",
  separateVentilation: "분리 환기",
  largeBreed: "대형견 가능",
  medicalReady: "투약/의료 케어",
  isolationRoom: "분리실",
  noMixedPlay: "강제 합사 없음",
  exerciseYard: "야외 운동장",
  dailyReport: "일일 리포트",
  noCallPolicy: "전화 없이 문의 가능",
  vaccinationCheck: "예방접종 확인",
  emergencyTransport: "응급 이동/연계"
};

export const DEMO_HOTELS: DemoHotel[] = [
  {
    id: "mapo-calm-suite",
    name: "마포 캄 스위트",
    region: "서울",
    district: "마포구",
    lat: 37.5638,
    lng: 126.9084,
    pricePerNightWon: 68000,
    trustScore: 92,
    evidenceCount: 4,
    sizeAccepted: ["Small", "Medium"],
    goodFor: ["Anxious", "Reactive", "Senior"],
    verifiedAt: "2026-04-18",
    verification: "직원 인터뷰 + 사진 체크리스트 + CCTV 화면 캡처 확인",
    summary: "조용한 개별 룸과 분리 케어 운영. 투약 기록 제공.",
    inquiry: "카카오/문자 문의 가능, 방문 전 사전 상담 제공",
    restrictions: ["반응성 강한 아이는 사전 적응 필요", "발정 중인 아이는 케어 불가"],
    features: [
      "cctv",
      "staff24",
      "nightSupervisor",
      "separateVentilation",
      "medicalReady",
      "isolationRoom",
      "noMixedPlay",
      "dailyReport",
      "noCallPolicy",
      "vaccinationCheck",
      "emergencyTransport"
    ]
  },
  {
    id: "bundang-safety-yard",
    name: "분당 세이프티 야드",
    region: "경기",
    district: "성남시 분당구",
    lat: 37.3826,
    lng: 127.1189,
    pricePerNightWon: 72000,
    trustScore: 88,
    evidenceCount: 5,
    sizeAccepted: ["Small", "Medium", "Large"],
    goodFor: ["High-energy", "Senior"],
    verifiedAt: "2026-03-30",
    verification: "시설 동선 점검 + 실내/야외 구역 사진 검수 + 백신 확인 절차 확인",
    summary: "야외 운동장 운영. 대형견 가능(체형/성향 확인 후).",
    inquiry: "문자/채팅 문의 가능, 전화 상담은 선택",
    restrictions: ["대형견은 성향 확인 후 예약 가능", "운동장 이용은 그룹 운영"],
    features: ["cctv", "staff24", "largeBreed", "medicalReady", "exerciseYard", "dailyReport", "vaccinationCheck", "emergencyTransport"]
  },
  {
    id: "songdo-medical-lodge",
    name: "송도 메디컬 로지",
    region: "인천",
    district: "연수구",
    lat: 37.3895,
    lng: 126.645,
    pricePerNightWon: 84000,
    trustScore: 95,
    evidenceCount: 6,
    sizeAccepted: ["Small", "Medium", "Large"],
    goodFor: ["Senior", "Anxious"],
    verifiedAt: "2026-04-24",
    verification: "연계 동물병원 확인 + 야간 상주 증빙 확인",
    summary: "투약 일정/노령견 케어 강점. 야간 상주가 명확합니다.",
    inquiry: "비대면 채팅으로 문진/접수 가능",
    restrictions: ["투약 항목 사전 입력 필수", "공격성 케이스는 케어 불가"],
    features: [
      "cctv",
      "staff24",
      "nightSupervisor",
      "separateVentilation",
      "medicalReady",
      "isolationRoom",
      "dailyReport",
      "noCallPolicy",
      "vaccinationCheck",
      "emergencyTransport"
    ]
  },
  {
    id: "daejeon-quiet-den",
    name: "대전 콰이어트 덴",
    region: "대전",
    district: "유성구",
    lat: 36.362,
    lng: 127.356,
    pricePerNightWon: 59000,
    trustScore: 83,
    evidenceCount: 4,
    sizeAccepted: ["Small", "Medium", "Large"],
    goodFor: ["Anxious", "Reactive", "Senior"],
    verifiedAt: "2026-03-12",
    verification: "직원 Q&A + 체크리스트 기반 운영 검수",
    summary: "조용한 구역 중심 운영. 강제 합사 없음.",
    inquiry: "채팅 문의 우선, 필요 시 전화 확인",
    restrictions: ["초대형견 케어 불가", "반응성 높은 아이는 조용 구역 배정"],
    features: ["cctv", "nightSupervisor", "separateVentilation", "largeBreed", "isolationRoom", "noMixedPlay", "dailyReport", "vaccinationCheck"]
  },
  {
    id: "busan-harbor-paws",
    name: "부산 하버 포즈",
    region: "부산",
    district: "해운대구",
    lat: 35.1631,
    lng: 129.1635,
    pricePerNightWon: 61000,
    trustScore: 81,
    evidenceCount: 3,
    sizeAccepted: ["Small", "Medium"],
    goodFor: ["Anxious"],
    verifiedAt: "2026-02-28",
    verification: "CCTV 접근 정책 확인 + 최근 운영 사진 검수",
    summary: "소형견 위주 분리 케어. 문의 답변이 빠릅니다.",
    inquiry: "예약/문의는 채팅 중심",
    restrictions: ["대형견 케어 불가", "마지막 체크인 이후 상주 인력 확인 필요"],
    features: ["cctv", "separateVentilation", "noMixedPlay", "dailyReport", "noCallPolicy", "vaccinationCheck"]
  },
  {
    id: "daegu-night-watch",
    name: "대구 나이트 워치",
    region: "대구",
    district: "수성구",
    lat: 35.8587,
    lng: 128.6308,
    pricePerNightWon: 70000,
    trustScore: 86,
    evidenceCount: 4,
    sizeAccepted: ["Small", "Medium", "Large"],
    goodFor: ["Reactive", "High-energy"],
    verifiedAt: "2026-04-05",
    verification: "야간 관리자 근무표 확인 + 분리실 운영 확인",
    summary: "야간 관리자 상주. 분리실 운영으로 반응성 케이스 대응.",
    inquiry: "채팅 문의 가능, 방문 전 사전 상담 권장",
    restrictions: ["분리실은 선착순 운영", "예방접종 미확인 시 입실 불가"],
    features: ["cctv", "staff24", "nightSupervisor", "isolationRoom", "noMixedPlay", "dailyReport", "vaccinationCheck", "emergencyTransport"]
  },
  {
    id: "gwangju-airy-house",
    name: "광주 에어리 하우스",
    region: "광주",
    district: "서구",
    lat: 35.1601,
    lng: 126.8514,
    pricePerNightWon: 63000,
    trustScore: 84,
    evidenceCount: 3,
    sizeAccepted: ["Small", "Medium"],
    goodFor: ["Anxious", "Senior"],
    verifiedAt: "2026-03-18",
    verification: "환기/소독 루틴 체크 + 일일 리포트 샘플 확인",
    summary: "분리 환기와 청결 루틴을 강조. 일일 리포트 제공.",
    inquiry: "전화 없이도 채팅으로 문의 가능",
    restrictions: ["대형견 케어 불가", "격한 운동이 필요한 아이는 적합도 확인 필요"],
    features: ["cctv", "separateVentilation", "dailyReport", "noCallPolicy", "vaccinationCheck"]
  },
  {
    id: "jeju-outdoor-ranch",
    name: "제주 아웃도어 랜치",
    region: "제주",
    district: "제주시",
    lat: 33.4996,
    lng: 126.5312,
    pricePerNightWon: 78000,
    trustScore: 87,
    evidenceCount: 4,
    sizeAccepted: ["Small", "Medium", "Large", "Giant"],
    goodFor: ["High-energy"],
    verifiedAt: "2026-04-10",
    verification: "야외 운동장 운영 확인 + 응급 연계 동선 확인",
    summary: "야외 운동장 중심. 활동량 많은 아이에게 적합.",
    inquiry: "예약은 채팅/문자, 필요 시 전화 확인",
    restrictions: ["우천 시 야외 이용 제한", "실내 분리실은 제한적"],
    features: ["cctv", "staff24", "largeBreed", "exerciseYard", "dailyReport", "vaccinationCheck", "emergencyTransport"]
  }
];

