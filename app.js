const FEATURE_MAP = {
  cctv: { label: "실시간 CCTV", weight: 14 },
  staff24: { label: "24시간 상주 인력", weight: 16 },
  nightSupervisor: { label: "야간 관리자", weight: 12 },
  separateVentilation: { label: "분리 환기", weight: 10 },
  largeBreed: { label: "대형견 가능", weight: 9 },
  medicalReady: { label: "투약 및 의료 케어", weight: 12 },
  isolationRoom: { label: "분리실", weight: 8 },
  noMixedPlay: { label: "강제 합사 없음", weight: 8 },
  exerciseYard: { label: "야외 운동장", weight: 6 },
  dailyReport: { label: "일일 리포트", weight: 5 },
  noCallPolicy: { label: "전화 없는 문의 가능", weight: 7 },
  vaccinationCheck: { label: "예방접종 확인", weight: 10 },
  emergencyTransport: { label: "응급 이동 계획", weight: 11 }
};

const SIZE_LABELS = {
  Small: "소형견",
  Medium: "중형견",
  Large: "대형견",
  Giant: "초대형견"
};

const TEMPERAMENT_LABELS = {
  Anxious: "불안이 큰 아이",
  Reactive: "반응성이 큰 아이",
  Senior: "노령견",
  "High-energy": "활동량이 많은 아이"
};

const FACILITIES = [
  {
    id: "mapo-calm-suite",
    name: "마포 캄 스위트",
    region: "서울",
    district: "마포구",
    distanceKm: 4.2,
    latLng: { lat: 37.5638, lng: 126.9084 },
    price: 68000,
    trustScore: 92,
    sourceCount: 4,
    lastUpdated: "2026-04-18",
    verification: "직원 인터뷰, 사진 체크리스트, 정책 캡처 확인",
    sizeAccepted: ["Small", "Medium"],
    goodFor: ["Anxious", "Reactive", "Senior"],
    features: ["cctv", "staff24", "nightSupervisor", "separateVentilation", "medicalReady", "isolationRoom", "noMixedPlay", "dailyReport", "noCallPolicy", "vaccinationCheck", "emergencyTransport"],
    restrictions: ["반응성이 큰 아이는 사전 적응일 필요", "발정 중인 아이는 이용 불가"],
    inquiry: "카카오 접수 폼과 서면 정책 답변 제공",
    summary: "조용한 개별 룸, 단독 산책 스케줄, 투약 기록을 제공하는 도심형 숙소입니다.",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "bundang-safety-yard",
    name: "분당 세이프티 야드",
    region: "경기",
    district: "성남시 분당구",
    distanceKm: 18.6,
    latLng: { lat: 37.3826, lng: 127.1189 },
    price: 72000,
    trustScore: 88,
    sourceCount: 5,
    lastUpdated: "2026-03-30",
    verification: "시설 동선 확인, 사진 체크리스트, 보호자 후기 교차 확인",
    sizeAccepted: ["Small", "Medium", "Large"],
    goodFor: ["High-energy", "Senior"],
    features: ["cctv", "staff24", "largeBreed", "medicalReady", "exerciseYard", "dailyReport", "vaccinationCheck", "emergencyTransport"],
    restrictions: ["대형견은 성향 확인 후 예약 가능", "운동장 이용은 크기별 그룹 운영"],
    inquiry: "온라인 폼 접수 후 채팅으로 추가 확인",
    summary: "야외 운동 시간표, 대형견 룸, 예방접종 확인 절차가 명확한 시설입니다.",
    image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "songdo-medical-lodge",
    name: "송도 메디컬 롯지",
    region: "인천",
    district: "연수구",
    distanceKm: 31.4,
    latLng: { lat: 37.3895, lng: 126.645 },
    price: 84000,
    trustScore: 95,
    sourceCount: 6,
    lastUpdated: "2026-04-24",
    verification: "협력 동물병원 확인 및 야간 상주 증빙 확인",
    sizeAccepted: ["Small", "Medium", "Large"],
    goodFor: ["Senior", "Anxious"],
    features: ["cctv", "staff24", "nightSupervisor", "separateVentilation", "medicalReady", "isolationRoom", "dailyReport", "noCallPolicy", "vaccinationCheck", "emergencyTransport"],
    restrictions: ["투약 스케줄 업로드 필수", "통제 어려운 공격성 케이스는 이용 불가"],
    inquiry: "서면 의료 문진표와 비동기 채팅 접수",
    summary: "투약 일정, 노령견, 야간 관리 증빙이 필요한 보호자에게 적합합니다.",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "busan-harbor-paws",
    name: "부산 하버 포즈",
    region: "부산",
    district: "해운대구",
    distanceKm: 326,
    latLng: { lat: 35.1631, lng: 129.1635 },
    price: 61000,
    trustScore: 81,
    sourceCount: 3,
    lastUpdated: "2026-02-28",
    verification: "정책 캡처와 최근 보호자 후기 확인",
    sizeAccepted: ["Small", "Medium"],
    goodFor: ["Anxious"],
    features: ["cctv", "separateVentilation", "noMixedPlay", "dailyReport", "noCallPolicy", "vaccinationCheck"],
    restrictions: ["대형견 이용 불가", "마지막 저녁 체크 후 상주 인력 없음"],
    inquiry: "예약 폼과 선택형 채팅 문의",
    summary: "소형견 위주로 분리 놀이와 사진 업데이트를 제공하는 낮은 장벽의 숙소입니다.",
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "jeju-calm-yard",
    name: "제주 캄 야드 보딩",
    region: "제주",
    district: "제주시",
    distanceKm: 455,
    latLng: { lat: 33.4996, lng: 126.5312 },
    price: 78000,
    trustScore: 86,
    sourceCount: 4,
    lastUpdated: "2026-04-06",
    verification: "야외 공간 사진 증빙과 서면 정책 체크리스트 확인",
    sizeAccepted: ["Small", "Medium", "Large", "Giant"],
    goodFor: ["High-energy", "Reactive"],
    features: ["cctv", "largeBreed", "isolationRoom", "noMixedPlay", "exerciseYard", "dailyReport", "noCallPolicy", "vaccinationCheck"],
    restrictions: ["야간 의료 상주 없음", "반응성이 큰 아이는 단독 운동장 예약만 가능"],
    inquiry: "온라인 문진표와 채팅만 운영",
    summary: "대형견과 활동량이 많은 아이를 위한 단독 운동장 스케줄이 있는 숙소입니다.",
    image: "https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "daegu-city-care",
    name: "대구 시티 도그케어",
    region: "대구",
    district: "수성구",
    distanceKm: 238,
    latLng: { lat: 35.858, lng: 128.63 },
    price: 54000,
    trustScore: 74,
    sourceCount: 2,
    lastUpdated: "2026-01-19",
    verification: "정책 캡처와 SNS 증빙 확인",
    sizeAccepted: ["Small", "Medium"],
    goodFor: ["High-energy"],
    features: ["cctv", "exerciseYard", "dailyReport", "vaccinationCheck"],
    restrictions: ["야간 상주 없음", "투약이 필요한 아이는 이용 불가"],
    inquiry: "전화 선호, 회원 가입 후 웹 예약 가능",
    summary: "기본 CCTV와 사진 리포트를 제공하는 합리적인 가격의 도심형 시설입니다.",
    image: "https://images.unsplash.com/photo-1554456854-55a089fd4cb2?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "daejeon-quiet-den",
    name: "대전 콰이어트 덴",
    region: "대전",
    district: "유성구",
    distanceKm: 146,
    latLng: { lat: 36.362, lng: 127.356 },
    price: 59000,
    trustScore: 83,
    sourceCount: 4,
    lastUpdated: "2026-03-12",
    verification: "직원 문답과 보호자 후기 교차 확인",
    sizeAccepted: ["Small", "Medium", "Large"],
    goodFor: ["Anxious", "Reactive", "Senior"],
    features: ["cctv", "nightSupervisor", "separateVentilation", "largeBreed", "isolationRoom", "noMixedPlay", "dailyReport", "vaccinationCheck"],
    restrictions: ["초대형견 이용 불가", "반응성이 큰 아이는 저자극 구역 배정"],
    inquiry: "서면 문진 후 예외 케이스만 전화 확인",
    summary: "민감한 아이를 위한 저자극 구역과 강제 합사 없는 운영 정책이 장점입니다.",
    image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "gwangju-family-stay",
    name: "광주 패밀리 스테이",
    region: "광주",
    district: "북구",
    distanceKm: 267,
    latLng: { lat: 35.174, lng: 126.911 },
    price: 50000,
    trustScore: 69,
    sourceCount: 2,
    lastUpdated: "2025-12-08",
    verification: "보호자 후기 확인과 정책 캡처",
    sizeAccepted: ["Small"],
    goodFor: ["Senior", "Anxious"],
    features: ["dailyReport", "noMixedPlay", "vaccinationCheck", "noCallPolicy"],
    restrictions: ["소형견만 가능", "실시간 CCTV 없음", "야간 상주 없음"],
    inquiry: "메시지 우선 접수",
    summary: "문의 장벽은 낮지만 안전 인프라는 제한적인 소형견 홈케어형 숙소입니다.",
    image: "https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=900&q=80"
  }
];

const state = {
  requiredFeatures: new Set(),
  compareIds: new Set(loadStoredCompareIds())
};

let naverMap = null;
let naverInfoWindow = null;
let naverMapReady = false;
let naverMarkers = [];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const numberFormatter = new Intl.NumberFormat("ko-KR");

function init() {
  populateRegionOptions();
  populateFeatureFilters();
  bindEvents();
  renderDatasetStats();
  initNaverMap();
  render();
}

function populateRegionOptions() {
  const regionSelect = $("#regionSelect");
  const regions = [...new Set(FACILITIES.map((facility) => facility.region))].sort((a, b) => a.localeCompare(b, "ko"));
  regions.forEach((region) => {
    const option = document.createElement("option");
    option.value = region;
    option.textContent = region;
    regionSelect.append(option);
  });
}

function populateFeatureFilters() {
  const featureFilters = $("#featureFilters");
  const priorityFeatures = [
    "cctv",
    "staff24",
    "nightSupervisor",
    "separateVentilation",
    "largeBreed",
    "medicalReady",
    "isolationRoom",
    "noMixedPlay",
    "noCallPolicy",
    "emergencyTransport"
  ];

  featureFilters.innerHTML = priorityFeatures
    .map((key) => `
      <label class="check-row">
        <input type="checkbox" name="feature" value="${key}">
        <span>${FEATURE_MAP[key].label}</span>
      </label>
    `)
    .join("");
}

function bindEvents() {
  $("#filtersForm").addEventListener("input", () => {
    syncRequiredFeatures();
    render();
  });

  $("#filtersForm").addEventListener("reset", () => {
    window.setTimeout(() => {
      state.requiredFeatures.clear();
      render();
    }, 0);
  });

  $("#sortSelect").addEventListener("change", render);
  $("#clearCompare").addEventListener("click", () => {
    state.compareIds.clear();
    persistCompare();
    renderCompare();
    renderResults(getVisibleFacilities());
  });

  $("#closeDialog").addEventListener("click", () => $("#detailsDialog").close());
  $("#detailsDialog").addEventListener("click", (event) => {
    if (event.target.id === "detailsDialog") {
      $("#detailsDialog").close();
    }
  });
}

function syncRequiredFeatures() {
  state.requiredFeatures = new Set($$('input[name="feature"]:checked').map((input) => input.value));
}

function renderDatasetStats() {
  const totalFeatureSlots = FACILITIES.length * Object.keys(FEATURE_MAP).length;
  const coveredFeatures = FACILITIES.reduce((sum, facility) => sum + facility.features.length, 0);
  const noCallCount = FACILITIES.filter((facility) => facility.features.includes("noCallPolicy")).length;
  const averageTrust = Math.round(average(FACILITIES.map((facility) => facility.trustScore)));

  $("#coverageRate").textContent = `${Math.round((coveredFeatures / totalFeatureSlots) * 100)}%`;
  $("#noCallRate").textContent = `${noCallCount}/${FACILITIES.length}`;
  $("#averageTrust").textContent = `${averageTrust}/100`;
}

function render() {
  const visibleFacilities = getVisibleFacilities();
  renderSummary(visibleFacilities);
  renderInsights(visibleFacilities);
  renderRegionDots(visibleFacilities);
  renderMapPins(visibleFacilities);
  renderResults(visibleFacilities);
  renderCompare();
}

function getVisibleFacilities() {
  const filters = getFilters();
  const filtered = FACILITIES.filter((facility) => facilityMatches(facility, filters));
  return sortFacilities(filtered, filters.sort);
}

function getFilters() {
  return {
    query: $("#searchInput").value.trim().toLowerCase(),
    region: $("#regionSelect").value,
    size: $("#sizeSelect").value,
    temperament: $("#temperamentSelect").value,
    medicalOnly: $("#medicalOnly").checked,
    noCallOnly: $("#noCallOnly").checked,
    sort: $("#sortSelect").value
  };
}

function facilityMatches(facility, filters) {
  const searchableText = [
    facility.name,
    facility.region,
    facility.district,
    facility.summary,
    facility.inquiry,
    facility.goodFor.map(labelTemperament).join(" "),
    facility.features.map((key) => FEATURE_MAP[key].label).join(" ")
  ].join(" ").toLowerCase();

  if (filters.query && !searchableText.includes(filters.query)) return false;
  if (filters.region !== "Any" && facility.region !== filters.region) return false;
  if (filters.size !== "Any" && !facility.sizeAccepted.includes(filters.size)) return false;
  if (filters.temperament !== "Any" && !facility.goodFor.includes(filters.temperament)) return false;
  if (filters.medicalOnly && !facility.features.includes("medicalReady")) return false;
  if (filters.noCallOnly && !facility.features.includes("noCallPolicy")) return false;

  return [...state.requiredFeatures].every((feature) => facility.features.includes(feature));
}

function sortFacilities(facilities, sort) {
  const sorted = [...facilities];

  if (sort === "trust") {
    return sorted.sort((a, b) => b.trustScore - a.trustScore);
  }

  if (sort === "price") {
    return sorted.sort((a, b) => a.price - b.price);
  }

  if (sort === "distance") {
    return sorted.sort((a, b) => a.distanceKm - b.distanceKm);
  }

  return sorted.sort((a, b) => getRecommendationScore(b) - getRecommendationScore(a));
}

function getRecommendationScore(facility) {
  const selectedFeatureWeight = [...state.requiredFeatures].reduce((sum, key) => {
    return sum + (facility.features.includes(key) ? FEATURE_MAP[key].weight : 0);
  }, 0);
  return facility.trustScore + selectedFeatureWeight + facility.sourceCount * 2;
}

function renderSummary(facilities) {
  $("#resultSummary").textContent = `현재 조건과 안전 필터에 맞는 시설 ${facilities.length}곳을 찾았습니다.`;
}

function renderInsights(facilities) {
  $("#staffedInsight").textContent = `${countWithFeature(facilities, "staff24")}/${facilities.length || 0}`;
  $("#largeDogInsight").textContent = `${facilities.filter((facility) => facility.sizeAccepted.includes("Large") || facility.sizeAccepted.includes("Giant")).length}/${facilities.length || 0}`;
  $("#priceInsight").textContent = facilities.length ? formatPrice(median(facilities.map((facility) => facility.price))) : "--";
}

function renderRegionDots(facilities) {
  const regionDots = $("#regionDots");
  const counts = facilities.reduce((map, facility) => {
    map.set(facility.region, (map.get(facility.region) || 0) + 1);
    return map;
  }, new Map());

  if (!counts.size) {
    regionDots.innerHTML = '<span class="region-pill">지역 매칭 없음</span>';
    return;
  }

  regionDots.innerHTML = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "ko"))
    .map(([region, count]) => `<span class="region-pill"><span>${count}</span>${region}</span>`)
    .join("");
}

async function initNaverMap() {
  const clientId = getNaverMapClientId();

  if (!clientId) {
    showMapFallback("API 키를 받으면 config.js의 naverMapClientId에 입력해 실제 네이버 지도를 표시합니다.");
    return;
  }

  try {
    await loadNaverMapScript(clientId);
    const center = new naver.maps.LatLng(36.45, 127.85);
    naverMap = new naver.maps.Map("naverMap", {
      center,
      zoom: 7,
      minZoom: 6,
      mapTypeControl: true,
      scaleControl: true,
      logoControl: true,
      mapDataControl: true
    });
    naverInfoWindow = new naver.maps.InfoWindow({
      borderWidth: 0,
      disableAnchor: false,
      backgroundColor: "transparent"
    });
    naverMapReady = true;
    hideMapFallback();
    renderMapPins(getVisibleFacilities());
  } catch (error) {
    showMapFallback("네이버 지도 스크립트를 불러오지 못했습니다. API 키와 허용 도메인을 확인해 주세요.");
  }
}

function getNaverMapClientId() {
  return (window.PUPSTAY_CONFIG?.naverMapClientId || "").trim();
}

function loadNaverMapScript(clientId) {
  if (window.naver?.maps) {
    return Promise.resolve();
  }

  const existingScript = document.querySelector("script[data-naver-map]");
  if (existingScript) {
    return new Promise((resolve, reject) => {
      existingScript.addEventListener("load", resolve, { once: true });
      existingScript.addEventListener("error", reject, { once: true });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${encodeURIComponent(clientId)}&language=ko`;
    script.async = true;
    script.dataset.naverMap = "true";
    script.addEventListener("load", resolve, { once: true });
    script.addEventListener("error", reject, { once: true });
    document.head.append(script);
  });
}

function renderMapPins(facilities) {
  if (!naverMapReady || !window.naver?.maps) return;

  naverMarkers.forEach((marker) => marker.setMap(null));
  naverMarkers = [];

  if (!facilities.length) {
    if (naverInfoWindow) naverInfoWindow.close();
    return;
  }

  const positions = facilities.map((facility) => new naver.maps.LatLng(facility.latLng.lat, facility.latLng.lng));

  facilities.forEach((facility, index) => {
    const marker = new naver.maps.Marker({
      position: positions[index],
      map: naverMap,
      title: facility.name,
      icon: {
        content: `<div class="naver-marker"><span>${facility.trustScore}</span></div>`,
        size: new naver.maps.Size(46, 46),
        anchor: new naver.maps.Point(23, 46)
      }
    });

    naver.maps.Event.addListener(marker, "click", () => {
      openMapInfo(facility, marker);
      openDetails(facility.id);
    });

    naverMarkers.push(marker);
  });

  fitMapToMarkers(positions);
}

function openMapInfo(facility, marker) {
  if (!naverInfoWindow) return;

  naverInfoWindow.setContent(`
    <div class="map-info">
      <strong>${facility.name}</strong>
      <span>${facility.region} ${facility.district}</span>
      <span>신뢰 점수 ${facility.trustScore}/100 · ${formatPrice(facility.price)}</span>
    </div>
  `);
  naverInfoWindow.open(naverMap, marker);
}

function fitMapToMarkers(positions) {
  if (positions.length === 1) {
    naverMap.setCenter(positions[0]);
    naverMap.setZoom(12);
    return;
  }

  const bounds = new naver.maps.LatLngBounds(positions[0], positions[0]);
  positions.slice(1).forEach((position) => bounds.extend(position));
  naverMap.panToBounds(bounds, { duration: 300 }, 64);
}

function showMapFallback(message) {
  $("#mapStatus").textContent = message;
  $("#mapFallback").hidden = false;
}

function hideMapFallback() {
  $("#mapFallback").hidden = true;
}

function renderResults(facilities) {
  const resultsGrid = $("#resultsGrid");
  $("#emptyState").hidden = facilities.length > 0;

  resultsGrid.innerHTML = facilities.map(renderFacilityCard).join("");

  $$(".details-button").forEach((button) => {
    button.addEventListener("click", () => openDetails(button.dataset.id));
  });

  $$(".compare-button").forEach((button) => {
    button.addEventListener("click", () => toggleCompare(button.dataset.id));
  });
}

function renderFacilityCard(facility) {
  const primaryFeatures = facility.features
    .slice(0, 5)
    .map((feature) => `<li>${FEATURE_MAP[feature].label}</li>`)
    .join("");
  const scoreAngle = `${Math.round(facility.trustScore * 3.6)}deg`;
  const compareActive = state.compareIds.has(facility.id);
  const fitBadges = [
    `${facility.region} · ${facility.district}`,
    `${facility.sizeAccepted.map(labelSize).join(", ")}`,
    `${facility.goodFor.slice(0, 2).map(labelTemperament).join(", ")} 적합`
  ];

  return `
    <article class="hotel-card">
      <div class="hotel-photo">
        <img src="${facility.image}" alt="${facility.name} 숙소 미리보기" loading="lazy">
        <div class="score-chip" style="--score-angle: ${scoreAngle}">
          <span>${facility.trustScore}</span>
        </div>
      </div>
      <div class="hotel-body">
        <div class="hotel-heading">
          <div>
            <h3>${facility.name}</h3>
            <p class="hotel-meta">${facility.summary}</p>
          </div>
          <span class="price">${formatPrice(facility.price)}</span>
        </div>
        <div class="badge-row">
          ${fitBadges.map((badge, index) => `<span class="badge ${index === 1 ? "blue" : ""}">${badge}</span>`).join("")}
        </div>
        <ul class="feature-list">${primaryFeatures}</ul>
        <p class="hotel-meta">${formatDate(facility.lastUpdated)} 업데이트 · 근거 ${facility.sourceCount}개 · 기준 거리 ${facility.distanceKm}km</p>
        <div class="card-actions">
          <button class="primary-button details-button" type="button" data-id="${facility.id}">상세 보기</button>
          <button class="ghost-button compare-button" type="button" data-id="${facility.id}">
            ${compareActive ? "후보 제거" : "비교 담기"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function openDetails(id) {
  const facility = FACILITIES.find((item) => item.id === id);
  if (!facility) return;

  $("#dialogRegion").textContent = `${facility.region} · ${facility.district}`;
  $("#dialogTitle").textContent = facility.name;
  $("#dialogBody").innerHTML = `
    <div class="detail-media">
      <img src="${facility.image}" alt="${facility.name} 숙소 미리보기">
      <div class="detail-stat-grid">
        <div class="detail-stat"><span>신뢰 점수</span><strong>${facility.trustScore}/100</strong></div>
        <div class="detail-stat"><span>1박 기준가</span><strong>${formatPrice(facility.price)}</strong></div>
        <div class="detail-stat"><span>근거 자료</span><strong>${facility.sourceCount}개</strong></div>
        <div class="detail-stat"><span>업데이트</span><strong>${formatDate(facility.lastUpdated)}</strong></div>
      </div>
    </div>
    <section>
      <h3>왜 맞는 후보인가요</h3>
      <p class="hotel-meta">${facility.summary}</p>
      <div class="badge-row">
        ${facility.goodFor.map((fit) => `<span class="badge blue">${labelTemperament(fit)}</span>`).join("")}
        ${facility.sizeAccepted.map((size) => `<span class="badge">${labelSize(size)}</span>`).join("")}
      </div>
    </section>
    <section>
      <h3>검증된 기능 체크리스트</h3>
      <ul class="feature-list">
        ${facility.features.map((feature) => `<li>${FEATURE_MAP[feature].label}</li>`).join("")}
      </ul>
    </section>
    <section>
      <h3>정책과 문의 경로</h3>
      <ul class="policy-list">
        <li>${facility.verification}</li>
        <li>${facility.inquiry}</li>
        ${facility.restrictions.map((restriction) => `<li>${restriction}</li>`).join("")}
      </ul>
    </section>
  `;
  $("#detailsDialog").showModal();
}

function toggleCompare(id) {
  if (state.compareIds.has(id)) {
    state.compareIds.delete(id);
  } else {
    if (state.compareIds.size >= 3) {
      const first = state.compareIds.values().next().value;
      state.compareIds.delete(first);
    }
    state.compareIds.add(id);
  }

  persistCompare();
  renderResults(getVisibleFacilities());
  renderCompare();
}

function renderCompare() {
  const compareContent = $("#compareContent");
  const selected = [...state.compareIds]
    .map((id) => FACILITIES.find((facility) => facility.id === id))
    .filter(Boolean);

  if (!selected.length) {
    compareContent.innerHTML = '<p class="compare-placeholder">검색 결과에서 최대 3곳까지 후보로 담아 안전 정책을 비교하세요.</p>';
    return;
  }

  compareContent.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>시설</th>
          <th>신뢰</th>
          <th>1박 가격</th>
          <th>핵심 근거</th>
          <th>적합 조건</th>
          <th>문의 방식</th>
        </tr>
      </thead>
      <tbody>
        ${selected.map(renderCompareRow).join("")}
      </tbody>
    </table>
  `;
}

function renderCompareRow(facility) {
  const critical = ["cctv", "staff24", "nightSupervisor", "medicalReady", "emergencyTransport"]
    .map((feature) => `${facility.features.includes(feature) ? "있음" : "없음"}: ${FEATURE_MAP[feature].label}`)
    .join("<br>");

  return `
    <tr>
      <td><strong>${facility.name}</strong><br>${facility.region} · ${facility.district}</td>
      <td>${facility.trustScore}/100<br>근거 ${facility.sourceCount}개</td>
      <td>${formatPrice(facility.price)}</td>
      <td>${critical}</td>
      <td>${facility.sizeAccepted.map(labelSize).join(", ")}<br>${facility.goodFor.map(labelTemperament).join(", ")}</td>
      <td>${facility.inquiry}</td>
    </tr>
  `;
}

function persistCompare() {
  localStorage.setItem("pupstayCompare", JSON.stringify([...state.compareIds]));
}

function loadStoredCompareIds() {
  try {
    return JSON.parse(localStorage.getItem("pupstayCompare") || "[]");
  } catch (error) {
    return [];
  }
}

function countWithFeature(facilities, feature) {
  return facilities.filter((facility) => facility.features.includes(feature)).length;
}

function average(values) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : Math.round((sorted[middle - 1] + sorted[middle]) / 2);
}

function formatDate(value) {
  return new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric" }).format(new Date(value));
}

function formatPrice(value) {
  return `${numberFormatter.format(value)}원`;
}

function labelSize(size) {
  return SIZE_LABELS[size] || size;
}

function labelTemperament(temperament) {
  return TEMPERAMENT_LABELS[temperament] || temperament;
}

document.addEventListener("DOMContentLoaded", init);
