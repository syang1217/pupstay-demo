import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const naverScriptSrc = [
  "https://oapi.map.naver.com",
  // NAVER Maps v3 may JSONP-load auth/style scripts over http when the page is http.
  ...(isDev ? ["http://oapi.map.naver.com"] : []),
  "https://*.map.naver.com",
  "https://*.map.naver.net",
  ...(isDev ? ["http://*.map.naver.net"] : []),
  "https://*.naver.com",
  "https://*.naver.net"
].join(" ");

const naverImgSrc = [
  "https://*.map.naver.com",
  "https://*.map.naver.net",
  ...(isDev ? ["http://*.map.naver.net"] : []),
  "https://static.naver.net",
  ...(isDev ? ["http://static.naver.net"] : []),
  "https://*.naver.com",
  "https://*.pstatic.net",
  "data:",
  "blob:"
].join(" ");

const naverConnectSrc = [
  "https://oapi.map.naver.com",
  "https://*.map.naver.com",
  "https://*.map.naver.net",
  "https://*.naver.com",
  "https://*.naver.net",
  // NAVER internal telemetry endpoint (seen in dev console).
  "https://kr-col-ext.nelo.navercorp.com",
  ...(isDev ? ["http://oapi.map.naver.com"] : [])
].join(" ");

const contentSecurityPolicy = [
  "default-src 'self'",
  // Next dev (webpack) uses eval-based tooling; allow it only in dev.
  `script-src 'self' ${isDev ? "'unsafe-eval' " : ""}'unsafe-inline' ${naverScriptSrc}`,
  // Some browsers distinguish element scripts; set explicitly to match.
  `script-src-elem 'self' ${isDev ? "'unsafe-eval' " : ""}'unsafe-inline' ${naverScriptSrc}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' ${naverImgSrc}`,
  `connect-src 'self' ${naverConnectSrc}`,
  "font-src 'self' https://*.pstatic.net https://oapi.map.naver.com",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'"
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy
          }
        ]
      }
    ];
  }
};

export default nextConfig;
