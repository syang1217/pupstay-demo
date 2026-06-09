import Link from "next/link";
import { notFound } from "next/navigation";
import { DEMO_HOTELS, FEATURE_LABEL } from "@/lib/demoHotels";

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

export default function HotelPage({ params }: { params: { id: string } }) {
  const hotel = DEMO_HOTELS.find((h) => h.id === params.id);
  if (!hotel) notFound();

  const featureLabels = hotel.features.map((k) => FEATURE_LABEL[k]);

  return (
    <section className="hotelPage">
      <div className="docTop">
        <div>
          <div className="eyebrow">Safety Scorecard</div>
          <h1 className="docTitle">{hotel.name}</h1>
          <div className="explorerSub">
            {hotel.region} · {hotel.district} · 1박 {formatPriceWon(hotel.pricePerNightWon)}
          </div>
        </div>
        <div className="hotelTopLinks">
          <Link className="textLink" href={`/?selected=${encodeURIComponent(hotel.id)}`}>
            지도에서 보기
          </Link>
          <Link className="textLink" href="/">
            홈
          </Link>
        </div>
      </div>

      <div className="detailsCard" style={{ display: "block" }} aria-label="상세 점검표">
        <div className="detailsHeader">
          <div>
            <div className="sectionLabel">요약</div>
            <div className="detailsText">{hotel.summary}</div>
          </div>
          <div className="scoreBadge" aria-label="신뢰 점수">
            {hotel.trustScore}
          </div>
        </div>

        <div className="detailsGrid">
          <div>
            <div className="sectionLabel">검증 방식</div>
            <div className="detailsText">{hotel.verification}</div>
            <div className="subText">검증일: {formatDateKo(hotel.verifiedAt)}</div>
          </div>
          <div>
            <div className="sectionLabel">문의 방식</div>
            <div className="detailsText">{hotel.inquiry}</div>
          </div>
        </div>

        <div className="sectionLabel">기능 체크리스트</div>
        <div className="pillGrid">
          {featureLabels.map((label) => (
            <span key={label} className="pill">
              {label}
            </span>
          ))}
        </div>

        <div className="sectionLabel">제한/주의</div>
        <ul className="bullets">
          {hotel.restrictions.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <div className="notice" style={{ marginTop: 14 }}>
          <strong>데모 데이터</strong>
          <span>현재 점검표는 가상 예시입니다. 실제 서비스에서는 검증 데이터로 교체해야 합니다.</span>
        </div>
      </div>
    </section>
  );
}

