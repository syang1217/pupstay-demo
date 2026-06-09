"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { DEMO_HOTELS, FEATURE_LABEL, type DemoHotel, type HotelFeatureKey } from "@/lib/demoHotels";

type NaverMaps = {
  Map: new (element: HTMLElement, options: { center: unknown; zoom: number; minZoom?: number }) => unknown;
  LatLng: new (lat: number, lng: number) => unknown;
  Marker: new (options: {
    position: unknown;
    map: unknown;
    title: string;
    icon?: { content: string };
    zIndex?: number;
  }) => unknown;
  Circle?: new (options: {
    center: unknown;
    map: unknown;
    radius: number;
    strokeWeight?: number;
    strokeColor?: string;
    strokeOpacity?: number;
    fillColor?: string;
    fillOpacity?: number;
  }) => unknown;
  LatLngBounds: new (sw: unknown, ne: unknown) => { extend: (latLng: unknown) => void };
  Event?: {
    addListener?: (target: unknown, evt: string, handler: () => void) => void;
    trigger?: (target: unknown, evt: string) => void;
  };
};

type NaverNamespace = { maps: NaverMaps };

declare global {
  interface Window {
    naver?: unknown;
  }
}

const NAVER_MAPS_LOAD_TIMEOUT_MS = 12000;
const DEMO_MODE_ENABLED = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_DEMO_MODE === "1";
const TINY_MAP_SIZE_PX = 140;
const OCEAN_DEMO_COORD: LatLng = { lat: -48.8767, lng: -123.3933 };
const OCEAN_FAKE_USER_COORD: LatLng = { lat: 37.1696, lng: 126.1719 }; // near Seungbongdo

type DemoScenario = "none" | "ocean" | "no_tiles" | "tiny";

const SIZE_LABEL: Record<DemoHotel["sizeAccepted"][number], string> = {
  Small: "소형견",
  Medium: "중형견",
  Large: "대형견",
  Giant: "초대형견"
};

const GOOD_FOR_LABEL: Record<DemoHotel["goodFor"][number], string> = {
  Anxious: "불안/예민",
  Reactive: "반응성",
  Senior: "노령견",
  "High-energy": "활동량 많음"
};

type SortKey = "trust" | "price_low" | "verified_new";

type Filters = {
  query: string;
  region: string;
  size: "Any" | DemoHotel["sizeAccepted"][number];
  medicalOnly: boolean;
  noCallOnly: boolean;
  requiredFeatures: Set<HotelFeatureKey>;
  sort: SortKey;
  nearMeEnabled: boolean;
  radiusKm: number;
};

type LatLng = { lat: number; lng: number };

function isLikelyTileImage(img: HTMLImageElement) {
  const src = (img.currentSrc || img.src || "").toLowerCase();
  const width = Number(img.getAttribute("width") || img.width || 0);
  const height = Number(img.getAttribute("height") || img.height || 0);
  const looksLikeTileSize = (width === 256 && height === 256) || (width === 512 && height === 512);
  const looksLikeMapTileSource =
    src.includes("map.pstatic.net") || src.includes("map.naver") || src.includes("/tile/") || src.includes("tiles");
  return looksLikeTileSize || looksLikeMapTileSource;
}

function formatPriceWon(amount: number) {
  return `${new Intl.NumberFormat("ko-KR").format(amount)}원`;
}

function formatDateKo(ymd: string) {
  try {
    return new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric" }).format(new Date(ymd));
  } catch {
    return ymd;
  }
}

function getNaver(): NaverNamespace | null {
  const naverAny = window.naver as unknown as NaverNamespace | undefined;
  return naverAny?.maps ? naverAny : null;
}

function waitForMaps(timeoutMs: number): Promise<void> {
  const started = Date.now();
  return new Promise((resolve, reject) => {
    const tick = () => {
      if (getNaver()) {
        resolve();
        return;
      }
      if (Date.now() - started >= timeoutMs) {
        reject(new Error("NAVER Maps load timeout"));
        return;
      }
      window.setTimeout(tick, 50);
    };
    tick();
  });
}

function renderMarkerHtml(hotel: DemoHotel, selected: boolean) {
  const color = selected ? "#245dba" : "#197253";
  return `
    <div class="naverMarker" style="background:${color}">
      <span>${hotel.trustScore}</span>
    </div>
  `;
}

function renderLocationDotHtml() {
  return `
    <div class="myLocationDotWrap" aria-hidden="true">
      <span class="myLocationPulse"></span>
      <span class="myLocationDot"></span>
    </div>
  `;
}

function haversineKm(a: LatLng, b: LatLng) {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sa = Math.sin(dLat / 2);
  const sb = Math.sin(dLng / 2);
  const c = 2 * Math.asin(Math.min(1, Math.sqrt(sa * sa + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sb * sb)));
  return R * c;
}

function parseFeaturesParam(raw: string | null): Set<HotelFeatureKey> {
  if (!raw) return new Set();
  const allowed = new Set(Object.keys(FEATURE_LABEL) as HotelFeatureKey[]);
  const next = new Set<HotelFeatureKey>();
  raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .forEach((k) => {
      if (allowed.has(k as HotelFeatureKey)) next.add(k as HotelFeatureKey);
    });
  return next;
}

function hotelMatchesFilters(hotel: DemoHotel, filters: Filters, myLocation: LatLng | null) {
  const q = filters.query.trim().toLowerCase();
  if (q) {
    const haystack = [
      hotel.name,
      hotel.region,
      hotel.district,
      hotel.summary,
      hotel.inquiry,
      hotel.features.map((k) => FEATURE_LABEL[k]).join(" ")
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(q)) return false;
  }

  if (filters.region !== "Any" && hotel.region !== filters.region) return false;
  if (filters.size !== "Any" && !hotel.sizeAccepted.includes(filters.size)) return false;
  if (filters.medicalOnly && !hotel.features.includes("medicalReady")) return false;
  if (filters.noCallOnly && !hotel.features.includes("noCallPolicy")) return false;

  for (const feature of filters.requiredFeatures) {
    if (!hotel.features.includes(feature)) return false;
  }

  if (filters.nearMeEnabled && myLocation) {
    const d = haversineKm(myLocation, { lat: hotel.lat, lng: hotel.lng });
    if (d > filters.radiusKm) return false;
  }

  return true;
}

function sortHotels(hotels: DemoHotel[], sort: SortKey) {
  const next = [...hotels];
  next.sort((a, b) => {
    if (sort === "trust") return b.trustScore - a.trustScore;
    if (sort === "price_low") return a.pricePerNightWon - b.pricePerNightWon;
    if (sort === "verified_new") return b.verifiedAt.localeCompare(a.verifiedAt);
    return 0;
  });
  return next;
}

export default function HotelExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const mapDivRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<unknown>(null);
  const markersRef = useRef<Array<{ hotelId: string; marker: unknown }>>([]);
  const myLocationMarkerRef = useRef<unknown>(null);
  const myLocationCircleRef = useRef<unknown>(null);
  const tileObserverRef = useRef<MutationObserver | null>(null);

  const [mapStatus, setMapStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [keyConfigured, setKeyConfigured] = useState<boolean>(false);
  const [origin, setOrigin] = useState<string>("");
  const [recommendedServiceUrl, setRecommendedServiceUrl] = useState<string>("");

  const initialSelected = searchParams.get("selected") || DEMO_HOTELS[0]?.id || "";
  const [selectedHotelId, setSelectedHotelId] = useState<string>(initialSelected);

  const [query, setQuery] = useState<string>(searchParams.get("q") || "");
  const [region, setRegion] = useState<string>(searchParams.get("region") || "Any");
  const [size, setSize] = useState<Filters["size"]>((searchParams.get("size") as Filters["size"]) || "Any");
  const [medicalOnly, setMedicalOnly] = useState<boolean>(searchParams.get("medical") === "1");
  const [noCallOnly, setNoCallOnly] = useState<boolean>(searchParams.get("nocall") === "1");
  const [sort, setSort] = useState<SortKey>((searchParams.get("sort") as SortKey) || "trust");
  const [requiredFeatures, setRequiredFeatures] = useState<Set<HotelFeatureKey>>(() => parseFeaturesParam(searchParams.get("features")));

  const [nearMeEnabled, setNearMeEnabled] = useState<boolean>(false);
  const [radiusKm, setRadiusKm] = useState<number>(10);
  const [myLocation, setMyLocation] = useState<LatLng | null>(null);
  const [geoStatus, setGeoStatus] = useState<"idle" | "loading" | "error" | "ready">("idle");

  const [mobileSheetOpen, setMobileSheetOpen] = useState<boolean>(false);
  const [demoScenario, setDemoScenario] = useState<DemoScenario>("none");

  const regions = useMemo(
    () => ["Any", ...Array.from(new Set(DEMO_HOTELS.map((h) => h.region))).sort((a, b) => a.localeCompare(b, "ko"))],
    []
  );

  const filters: Filters = useMemo(
    () => ({ query, region, size, medicalOnly, noCallOnly, requiredFeatures, sort, nearMeEnabled, radiusKm }),
    [query, region, size, medicalOnly, noCallOnly, requiredFeatures, sort, nearMeEnabled, radiusKm]
  );

  const filteredHotels = useMemo(() => DEMO_HOTELS.filter((h) => hotelMatchesFilters(h, filters, myLocation)), [filters, myLocation]);
  const visibleHotels = useMemo(() => sortHotels(filteredHotels, sort), [filteredHotels, sort]);

  const selectedHotel = useMemo(
    () => DEMO_HOTELS.find((h) => h.id === selectedHotelId) ?? visibleHotels[0] ?? DEMO_HOTELS[0],
    [selectedHotelId, visibleHotels]
  );

  const showDemoControls = DEMO_MODE_ENABLED;
  const isOceanDemo = demoScenario === "ocean";
  const mapFrameClassName =
    demoScenario === "no_tiles" ? "mapFrame demoNoTiles" : demoScenario === "tiny" ? "mapFrame demoTiny" : "mapFrame";

  useEffect(() => {
    // URL 공유를 위해 필터/선택 상태를 동기화합니다.
    const next = new URLSearchParams();
    if (query.trim()) next.set("q", query.trim());
    if (region !== "Any") next.set("region", region);
    if (size !== "Any") next.set("size", size);
    if (medicalOnly) next.set("medical", "1");
    if (noCallOnly) next.set("nocall", "1");
    if (sort !== "trust") next.set("sort", sort);
    if (requiredFeatures.size) next.set("features", Array.from(requiredFeatures).join(","));
    if (selectedHotelId) next.set("selected", selectedHotelId);
    router.replace(`/?${next.toString()}`);
  }, [query, region, size, medicalOnly, noCallOnly, sort, requiredFeatures, selectedHotelId, router]);

  useEffect(() => {
    let cancelled = false;

    async function initMap() {
      setOrigin(window.location.origin);
      try {
        const url = new URL(window.location.href);
        setRecommendedServiceUrl(`${url.protocol}//${url.hostname}`);
      } catch {
        setRecommendedServiceUrl("");
      }

      const key = (process.env.NEXT_PUBLIC_NAVER_MAPS_CLIENT_ID || "").trim();
      setKeyConfigured(key.length > 0);
      if (!key) {
        setMapStatus("error");
        return;
      }
      if (!mapDivRef.current) return;

      try {
        setMapStatus("loading");
        await waitForMaps(NAVER_MAPS_LOAD_TIMEOUT_MS);
        if (cancelled) return;

        const naver = getNaver();
        if (!naver) throw new Error("NAVER Maps not available");
        if (!mapDivRef.current) return;

        if (!mapInstanceRef.current) {
          mapInstanceRef.current = new naver.maps.Map(mapDivRef.current, {
            center: new naver.maps.LatLng(36.45, 127.85),
            zoom: 7,
            minZoom: 6
          });
        }

        refreshMarkers(visibleHotels);
        window.setTimeout(() => getNaver()?.maps.Event?.trigger?.(mapInstanceRef.current, "resize"), 0);

        setMapStatus("ready");
      } catch {
        if (!cancelled) setMapStatus("error");
      }
    }

    void initMap();
    return () => {
      cancelled = true;
      tileObserverRef.current?.disconnect();
      tileObserverRef.current = null;
      showMapTiles();
      clearLocationIndicator();
      clearMarkers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (mapStatus !== "ready") return;
    refreshMarkers(visibleHotels);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleHotels, mapStatus, demoScenario, selectedHotelId]);

  useEffect(() => {
    if (mapStatus !== "ready") return;
    const naver = getNaver();
    if (!naver || !mapInstanceRef.current) return;
    window.setTimeout(() => naver.maps.Event?.trigger?.(mapInstanceRef.current, "resize"), 0);
  }, [demoScenario, mapStatus]);

  useEffect(() => {
    if (mapStatus !== "ready") return;
    if (!mapDivRef.current) return;

    tileObserverRef.current?.disconnect();
    tileObserverRef.current = null;

    if (demoScenario !== "no_tiles") {
      showMapTiles();
      return;
    }

    hideMapTiles();
    const observer = new MutationObserver(() => hideMapTiles());
    observer.observe(mapDivRef.current, { childList: true, subtree: true });
    tileObserverRef.current = observer;

    return () => {
      observer.disconnect();
      tileObserverRef.current = null;
      showMapTiles();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demoScenario, mapStatus]);

  useEffect(() => {
    if (mapStatus !== "ready") return;
    updateMarkerSelection();
    if (selectedHotel && demoScenario !== "ocean") panToHotel(selectedHotel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedHotelId, mapStatus, demoScenario]);

  useEffect(() => {
    if (mapStatus !== "ready") return;
    if (demoScenario === "ocean") return;
    if (myLocation) {
      setLocationIndicator(myLocation);
      return;
    }
    clearLocationIndicator();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapStatus, demoScenario, myLocation]);

  function clearMarkers() {
    markersRef.current.forEach(({ marker }) => {
      (marker as unknown as { setMap?: (m: unknown) => void })?.setMap?.(null);
    });
    markersRef.current = [];
  }

  function clearLocationIndicator() {
    (myLocationMarkerRef.current as { setMap?: (m: unknown) => void } | null)?.setMap?.(null);
    (myLocationCircleRef.current as { setMap?: (m: unknown) => void } | null)?.setMap?.(null);
    myLocationMarkerRef.current = null;
    myLocationCircleRef.current = null;
  }

  function setLocationIndicator(position: LatLng, accuracyMeters = 200) {
    const naver = getNaver();
    if (!naver || !mapInstanceRef.current) return;
    const map = mapInstanceRef.current;
    const ll = new naver.maps.LatLng(position.lat, position.lng);

    if (!myLocationMarkerRef.current) {
      myLocationMarkerRef.current = new naver.maps.Marker({
        position: ll,
        map,
        title: "현재 위치",
        icon: { content: renderLocationDotHtml() },
        zIndex: 260
      });
    } else {
      (myLocationMarkerRef.current as { setPosition?: (next: unknown) => void; setMap?: (m: unknown) => void }).setMap?.(map);
      (myLocationMarkerRef.current as { setPosition?: (next: unknown) => void }).setPosition?.(ll);
    }

    if (!naver.maps.Circle) return;
    if (!myLocationCircleRef.current) {
      myLocationCircleRef.current = new naver.maps.Circle({
        center: ll,
        radius: accuracyMeters,
        map,
        strokeWeight: 1,
        strokeColor: "#2b66d9",
        strokeOpacity: 0.35,
        fillColor: "#2b66d9",
        fillOpacity: 0.16
      });
    } else {
      (
        myLocationCircleRef.current as {
          setMap?: (m: unknown) => void;
          setCenter?: (next: unknown) => void;
          setRadius?: (meters: number) => void;
        }
      ).setMap?.(map);
      (myLocationCircleRef.current as { setCenter?: (next: unknown) => void }).setCenter?.(ll);
      (myLocationCircleRef.current as { setRadius?: (meters: number) => void }).setRadius?.(accuracyMeters);
    }
  }

  function refreshMarkers(hotels: DemoHotel[]) {
    clearMarkers();
    const naver = getNaver();
    if (!naver) return;
    if (!mapInstanceRef.current) return;

    const map = mapInstanceRef.current;
    const mapWithOptions = map as unknown as { setOptions?: (opts: { minZoom?: number }) => void };

    if (demoScenario === "ocean") {
      mapWithOptions.setOptions?.({ minZoom: 1 });
      const markerHotel = selectedHotel ?? hotels[0] ?? DEMO_HOTELS[0];
      if (!markerHotel) return;
      clearLocationIndicator();
      const hotelPosition = new naver.maps.LatLng(OCEAN_DEMO_COORD.lat, OCEAN_DEMO_COORD.lng);
      const marker = new naver.maps.Marker({
        position: hotelPosition,
        map,
        title: markerHotel.name,
        icon: { content: renderMarkerHtml(markerHotel, true) },
        zIndex: 220
      });
      markersRef.current.push({ hotelId: markerHotel.id, marker });

      // Force-render a fake "current location" dot near Seungbongdo for demo recording.
      setLocationIndicator(OCEAN_FAKE_USER_COORD, 80);

      const oceanMap = map as unknown as {
        setCenter?: (ll: unknown) => void;
        setZoom?: (z: number) => void;
        panToBounds?: (b: unknown, opts?: unknown, padding?: number) => void;
      };
      const bounds = new naver.maps.LatLngBounds(hotelPosition, hotelPosition);
      bounds.extend(new naver.maps.LatLng(OCEAN_FAKE_USER_COORD.lat, OCEAN_FAKE_USER_COORD.lng));
      oceanMap.panToBounds?.(bounds, { duration: 0 }, 90);
      return;
    }

    mapWithOptions.setOptions?.({ minZoom: 6 });

    const positions = hotels.map((hotel) => new naver.maps.LatLng(hotel.lat, hotel.lng));

    hotels.forEach((hotel, index) => {
      const marker = new naver.maps.Marker({
        position: positions[index],
        map,
        title: hotel.name,
        icon: { content: renderMarkerHtml(hotel, hotel.id === selectedHotelId) }
      });
      naver.maps.Event?.addListener?.(marker, "click", () => {
        setSelectedHotelId(hotel.id);
        setMobileSheetOpen(true);
      });
      markersRef.current.push({ hotelId: hotel.id, marker });
    });

    fitToMarkers(positions);
  }

  function updateMarkerSelection() {
    const naver = getNaver();
    if (!naver) return;
    markersRef.current.forEach(({ hotelId, marker }) => {
      const hotel = DEMO_HOTELS.find((h) => h.id === hotelId);
      if (!hotel) return;
      (marker as unknown as { setIcon?: (icon: unknown) => void })?.setIcon?.({
        content: renderMarkerHtml(hotel, hotelId === selectedHotelId)
      });
    });
  }

  function fitToMarkers(positions: unknown[]) {
    const naver = getNaver();
    if (!naver) return;
    const map = mapInstanceRef.current as unknown as {
      panToBounds?: (b: unknown, opts?: unknown, padding?: number) => void;
      setCenter?: (ll: unknown) => void;
      setZoom?: (z: number) => void;
    };
    if (!map) return;

    if (positions.length === 1) {
      map.setCenter?.(positions[0]);
      map.setZoom?.(12);
      return;
    }
    if (positions.length === 0) return;

    const bounds = new naver.maps.LatLngBounds(positions[0], positions[0]);
    positions.slice(1).forEach((position) => bounds.extend(position));
    map.panToBounds?.(bounds, { duration: 250 }, 64);
  }

  function panToHotel(hotel: DemoHotel) {
    const naver = getNaver();
    if (!naver) return;
    const map = mapInstanceRef.current as unknown as {
      panTo?: (ll: unknown) => void;
      setCenter?: (ll: unknown) => void;
      setZoom?: (z: number) => void;
    };
    if (!map) return;
    const ll = new naver.maps.LatLng(hotel.lat, hotel.lng);
    map.panTo?.(ll);
    map.setCenter?.(ll);
    map.setZoom?.(12);
  }

  function toggleRequiredFeature(feature: HotelFeatureKey) {
    setRequiredFeatures((prev) => {
      const next = new Set(prev);
      if (next.has(feature)) next.delete(feature);
      else next.add(feature);
      return next;
    });
  }

  function resetFilters() {
    setQuery("");
    setRegion("Any");
    setSize("Any");
    setMedicalOnly(false);
    setNoCallOnly(false);
    setSort("trust");
    setRequiredFeatures(new Set());
    setNearMeEnabled(false);
    setRadiusKm(10);
    setGeoStatus("idle");
    setMyLocation(null);
  }

  function hideMapTiles() {
    if (!mapDivRef.current) return;
    const images = mapDivRef.current.querySelectorAll("img");
    images.forEach((img) => {
      if (isLikelyTileImage(img)) img.classList.add("demoHiddenTile");
    });
  }

  function showMapTiles() {
    if (!mapDivRef.current) return;
    mapDivRef.current.querySelectorAll(".demoHiddenTile").forEach((node) => node.classList.remove("demoHiddenTile"));
  }

  function setScenarioOcean() {
    setNearMeEnabled(false);
    setDemoScenario("ocean");
  }

  function setScenarioNoTiles() {
    setDemoScenario("no_tiles");
  }

  function setScenarioTinyMap() {
    setDemoScenario("tiny");
  }

  function resetDemoScenario() {
    setDemoScenario("none");
  }

  async function useMyLocation() {
    if (demoScenario === "ocean") return;
    if (!("geolocation" in navigator)) {
      setGeoStatus("error");
      return;
    }
    setGeoStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setMyLocation(next);
        setGeoStatus("ready");
        setNearMeEnabled(true);
        setLocationIndicator(next, Math.max(60, Math.round(pos.coords.accuracy || 0)));
        // 지도도 함께 이동
        const naver = getNaver();
        const map = mapInstanceRef.current as unknown as { setCenter?: (ll: unknown) => void; setZoom?: (z: number) => void };
        if (naver && map) {
          const ll = new naver.maps.LatLng(next.lat, next.lng);
          map.setCenter?.(ll);
          map.setZoom?.(12);
        }
      },
      () => setGeoStatus("error"),
      { enableHighAccuracy: false, timeout: 8000 }
    );
  }

  async function copyShareLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // ignore
    }
  }

  const featureChecklist: HotelFeatureKey[] = useMemo(
    () => [
      "cctv",
      "staff24",
      "nightSupervisor",
      "largeBreed",
      "medicalReady",
      "noCallPolicy",
      "vaccinationCheck",
      "emergencyTransport",
      "isolationRoom",
      "noMixedPlay",
      "separateVentilation",
      "exerciseYard",
      "dailyReport"
    ],
    []
  );

  const quickFilters: Array<{ key: HotelFeatureKey; label: string }> = useMemo(
    () => [
      { key: "cctv", label: "CCTV" },
      { key: "staff24", label: "24시간" },
      { key: "largeBreed", label: "대형견" },
      { key: "medicalReady", label: "의료케어" },
      { key: "noCallPolicy", label: "전화없이" }
    ],
    []
  );

  const detailsFeatureLabels = selectedHotel ? selectedHotel.features.map((k) => FEATURE_LABEL[k]) : [];
  const showHotels = visibleHotels.length ? visibleHotels : sortHotels(DEMO_HOTELS, sort);

  return (
    <div className="explorer">
      <div className="explorerHeader">
        <div>
          <div className="eyebrow">Anxious Protector 모드</div>
          <h1 className="explorerTitle">안전 기준으로 애견 호텔 찾기</h1>
          <div className="explorerSub">검색, 필터, 지도 선택, 상세 점검표를 한 화면에서 비교합니다. (데모 데이터)</div>
        </div>
        <div className="headerLinks">
          <button className="textButton" type="button" onClick={copyShareLink} title="현재 검색/선택 상태 링크 복사">
            공유 링크 복사
          </button>
          <Link className="textLink" href="/docs">
            문서
          </Link>
        </div>
      </div>

      <div className="split">
        <aside className="leftPane" aria-label="검색 및 결과 목록">
          <div className="filterCard">
            <div className="filterHeader">
              <div className="filterTitle">필터</div>
              <button className="textButton" type="button" onClick={resetFilters}>
                초기화
              </button>
            </div>

            <div className="chipRow" aria-label="빠른 필터">
              {quickFilters.map((qf) => {
                const on = requiredFeatures.has(qf.key);
                return (
                  <button
                    key={qf.key}
                    type="button"
                    className={on ? "chip chipActive" : "chip"}
                    onClick={() => toggleRequiredFeature(qf.key)}
                    title={FEATURE_LABEL[qf.key]}
                  >
                    {qf.label}
                  </button>
                );
              })}
            </div>

            <label className="field">
              <span>검색어</span>
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="업체명/지역/기능" />
            </label>

            <div className="grid2">
              <label className="field">
                <span>지역</span>
                <select value={region} onChange={(e) => setRegion(e.target.value)}>
                  {regions.map((r) => (
                    <option key={r} value={r}>
                      {r === "Any" ? "전체" : r}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>크기</span>
                <select value={size} onChange={(e) => setSize(e.target.value as Filters["size"])}>
                  <option value="Any">전체</option>
                  <option value="Small">소형견</option>
                  <option value="Medium">중형견</option>
                  <option value="Large">대형견</option>
                  <option value="Giant">초대형견</option>
                </select>
              </label>
            </div>

            <label className="checkRow">
              <input type="checkbox" checked={medicalOnly} onChange={(e) => setMedicalOnly(e.target.checked)} />
              <span>투약/의료 케어 가능만</span>
            </label>
            <label className="checkRow">
              <input type="checkbox" checked={noCallOnly} onChange={(e) => setNoCallOnly(e.target.checked)} />
              <span>전화 없이 문의 가능만</span>
            </label>

            {!isOceanDemo ? (
              <>
                <div className="nearMeRow">
                  <button className="ghostButton" type="button" onClick={useMyLocation} disabled={geoStatus === "loading"}>
                    내 주변
                  </button>
                  <label className="checkRow compact">
                    <input
                      type="checkbox"
                      checked={nearMeEnabled}
                      onChange={(e) => setNearMeEnabled(e.target.checked)}
                      disabled={!myLocation}
                    />
                    <span>반경</span>
                  </label>
                  <select value={radiusKm} onChange={(e) => setRadiusKm(Number(e.target.value))} disabled={!nearMeEnabled || !myLocation}>
                    <option value={3}>3km</option>
                    <option value={5}>5km</option>
                    <option value={10}>10km</option>
                    <option value={20}>20km</option>
                  </select>
                </div>
                {geoStatus === "error" ? <div className="muted small">위치 정보를 가져오지 못했습니다.</div> : null}
                {nearMeEnabled && !myLocation ? <div className="muted small">내 주변 필터를 쓰려면 먼저 위치 권한이 필요합니다.</div> : null}
              </>
            ) : null}

            <div className="grid2">
              <label className="field">
                <span>정렬</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                  <option value="trust">신뢰 점수 높은 순</option>
                  <option value="price_low">가격 낮은 순</option>
                  <option value="verified_new">최근 검증 순</option>
                </select>
              </label>
              <div className="field">
                <span>지도</span>
                <button className="ghostButton" type="button" onClick={() => refreshMarkers(visibleHotels)} disabled={mapStatus !== "ready"}>
                  결과에 맞추기
                </button>
              </div>
            </div>

            <div className="sectionLabel">필수 안전 기능</div>
            <div className="checkList">
              {featureChecklist.map((key) => (
                <label key={key} className="checkRow">
                  <input type="checkbox" checked={requiredFeatures.has(key)} onChange={() => toggleRequiredFeature(key)} />
                  <span>{FEATURE_LABEL[key]}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="resultHeader">
            <div className="resultTitle">검색 결과</div>
            <div className="resultMeta">{visibleHotels.length}곳</div>
          </div>

          <div className="list" role="list" aria-label="호텔 목록">
            {showHotels.map((hotel) => {
              const active = hotel.id === selectedHotelId;
              return (
                <button
                  key={hotel.id}
                  type="button"
                  className={active ? "hotelCard hotelCardActive" : "hotelCard"}
                  onClick={() => {
                    setSelectedHotelId(hotel.id);
                    setMobileSheetOpen(true);
                  }}
                  role="listitem"
                >
                  <div className="cardTop">
                    <div>
                      <div className="hotelName">{hotel.name}</div>
                      <div className="hotelMeta">
                        {hotel.region} · {hotel.district} · 1박 {formatPriceWon(hotel.pricePerNightWon)}
                      </div>
                    </div>
                    <div className="scorePill" aria-label="신뢰 점수">
                      {hotel.trustScore}
                    </div>
                  </div>
                  <div className="hotelSummary">{hotel.summary}</div>
                  <div className="chipRow">
                    <span className="miniChip">{hotel.sizeAccepted.map((s) => SIZE_LABEL[s]).join(", ")}</span>
                    <span className="miniChip blue">{hotel.goodFor.map((g) => GOOD_FOR_LABEL[g]).join(", ")}</span>
                    <span className="miniChip">근거 {hotel.evidenceCount}개</span>
                  </div>
                  <div className="cardActions">
                    <span className="subText">최근 검증 {formatDateKo(hotel.verifiedAt)}</span>
                    <Link className="ghostLink" href={`/hotel/${hotel.id}`}>
                      상세 보기
                    </Link>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="rightPane" aria-label="지도 및 상세 정보">
          <div className="mapCard">
            <div className="mapHeader">
              <div>
                <div className="mapTitle">지도</div>
                <div className="mapSub">마커를 눌러 선택하거나, 왼쪽 목록에서 선택하세요.</div>
              </div>
              {selectedHotel ? (
                <button className="primaryButton" type="button" onClick={() => setMobileSheetOpen(true)}>
                  선택 호텔 보기
                </button>
              ) : null}
            </div>

            <div
              className={mapFrameClassName}
              style={demoScenario === "tiny" ? ({ "--demo-map-size": `${TINY_MAP_SIZE_PX}px` } as CSSProperties) : undefined}
              aria-label="네이버 지도"
            >
              <div ref={mapDivRef} className="mapCanvas" />
              {mapStatus !== "ready" ? (
                <div className="mapOverlay" aria-live="polite">
                  {mapStatus === "error" ? (
                    <>
                      <strong>지도를 표시할 수 없습니다.</strong>
                      <p className="muted">환경변수 또는 Web 서비스 URL 등록을 확인해 주세요.</p>
                      <p className="muted">현재 접속 주소: {origin || "-"}</p>
                      <p className="muted">클라이언트 키 상태: {keyConfigured ? "설정됨" : "없음"}</p>
                      {recommendedServiceUrl ? (
                        <p className="muted">힌트: Web 서비스 URL은 보통 포트/경로 없이 도메인만 등록합니다: {recommendedServiceUrl}</p>
                      ) : null}
                    </>
                  ) : (
                    <>
                      <strong>지도를 불러오는 중입니다.</strong>
                      <p className="muted">잠시만 기다려 주세요.</p>
                    </>
                  )}
                </div>
              ) : null}
            </div>
          </div>

          <div className="detailsCard" aria-label="선택 호텔 상세">
            {selectedHotel ? (
              <>
                <div className="detailsHeader">
                  <div>
                    <div className="eyebrow">안전 점검표</div>
                    <div className="detailsTitle">{selectedHotel.name}</div>
                    <div className="detailsMeta">
                      {selectedHotel.region} · {selectedHotel.district} · 1박 {formatPriceWon(selectedHotel.pricePerNightWon)}
                    </div>
                  </div>
                  <div className="scoreBadge">{selectedHotel.trustScore}</div>
                </div>

                <div className="detailsGrid">
                  <div>
                    <div className="sectionLabel">요약</div>
                    <div className="detailsText">{selectedHotel.summary}</div>
                  </div>
                  <div>
                    <div className="sectionLabel">검증 방식</div>
                    <div className="detailsText">{selectedHotel.verification}</div>
                    <div className="subText">검증일: {formatDateKo(selectedHotel.verifiedAt)}</div>
                  </div>
                </div>

                <div className="sectionLabel">기능 체크리스트</div>
                <div className="pillGrid">
                  {detailsFeatureLabels.map((label) => (
                    <span key={label} className="pill">
                      {label}
                    </span>
                  ))}
                </div>

                <div className="detailsGrid">
                  <div>
                    <div className="sectionLabel">문의 방식</div>
                    <div className="detailsText">{selectedHotel.inquiry}</div>
                  </div>
                  <div>
                    <div className="sectionLabel">제한/주의</div>
                    <ul className="bullets">
                      {selectedHotel.restrictions.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            ) : (
              <div className="muted">호텔을 선택해 주세요.</div>
            )}
          </div>

          <div className="notice">
            <strong>데모 데이터</strong>
            <span>현재 호텔/좌표/정책은 가상 예시입니다. 실제 서비스에서는 검증 데이터로 교체해야 합니다.</span>
          </div>
        </section>
      </div>

      <div className="mobileSheet" data-open={mobileSheetOpen ? "true" : "false"} aria-label="상세(모바일)">
        <button
          className="sheetHandle"
          type="button"
          onClick={() => setMobileSheetOpen((v) => !v)}
          aria-label="상세 열기/접기"
        >
          <span />
        </button>
        {selectedHotel ? (
          <div className="sheetContent">
            <div className="detailsHeader">
              <div>
                <div className="eyebrow">선택 호텔</div>
                <div className="detailsTitle">{selectedHotel.name}</div>
                <div className="detailsMeta">
                  {selectedHotel.region} · {selectedHotel.district} · 1박 {formatPriceWon(selectedHotel.pricePerNightWon)}
                </div>
              </div>
              <div className="scoreBadge">{selectedHotel.trustScore}</div>
            </div>
            <div className="detailsText">{selectedHotel.summary}</div>
            <div className="sheetActions">
              <Link className="primaryLink" href={`/hotel/${selectedHotel.id}`}>
                상세 페이지로 이동
              </Link>
              <button className="ghostButton" type="button" onClick={() => panToHotel(selectedHotel)}>
                지도에서 보기
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {showDemoControls ? (
        <div className="demoControls" aria-label="demo controls">
          <button type="button" className="demoButton" onClick={setScenarioOcean}>
            바다좌표
          </button>
          <button type="button" className="demoButton" onClick={setScenarioNoTiles}>
            지도없음
          </button>
          <button type="button" className="demoButton" onClick={setScenarioTinyMap}>
            콩맵
          </button>
          <button type="button" className="demoButton demoButtonReset" onClick={resetDemoScenario}>
            정상복구
          </button>
        </div>
      ) : null}
    </div>
  );
}
