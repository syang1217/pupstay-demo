"use client";

import dynamic from "next/dynamic";

const HotelExplorer = dynamic(() => import("@/components/HotelExplorer"), {
  ssr: false,
  loading: () => (
    <section className="card">
      <h1 className="title">탐색 화면 로딩 중</h1>
      <div className="mapPlaceholder" aria-label="지도 로딩 상태" />
      <p className="muted">네이버 지도 스크립트를 불러오고 있어요. 잠시만 기다려 주세요.</p>
    </section>
  )
});

export default function NaverMapShell() {
  return <HotelExplorer />;
}

