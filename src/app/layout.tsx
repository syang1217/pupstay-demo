import type { ReactNode } from "react";
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "PupStay Finder",
  description: "검증 기반 반려견 호텔 검색"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const ncpKeyId = (process.env.NEXT_PUBLIC_NAVER_MAPS_CLIENT_ID || "").trim();

  return (
    <html lang="ko" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {ncpKeyId ? (
          <Script
            src={`https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${encodeURIComponent(ncpKeyId)}&language=ko`}
            strategy="afterInteractive"
          />
        ) : null}

        <header className="topbar">
          <div className="brand">
            <div className="brandMark" aria-hidden>
              PS
            </div>
            <div>
              <div className="brandName">PupStay Finder</div>
              <div className="brandSubtitle">검증 기반 반려견 호텔 검색</div>
            </div>
          </div>
        </header>

        <main className="shell">{children}</main>
      </body>
    </html>
  );
}

