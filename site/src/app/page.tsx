import Link from "next/link";
import FacilityCard from "@/components/FacilityCard";
import { getAllFacilities, getAllNews } from "@/lib/facilities";

export default async function Home() {
  const allFacilities = getAllFacilities();
  const recentFacilities = allFacilities.slice(0, 6);
  const recentNews = await getAllNews();
  const latestNews = recentNews.slice(0, 3);

  return (
    <>
      {/* 히어로 섹션 */}
      <section className="bg-gradient-to-br from-amber-50 to-stone-100 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-700 font-semibold mb-3 text-sm tracking-wide uppercase">효밀케어</p>
          <h1 className="text-4xl md:text-5xl font-bold text-stone-800 leading-tight mb-6">
            전국 요양시설을<br className="md:hidden" /> 한눈에
          </h1>
          <p className="text-lg text-stone-600 mb-8 max-w-xl mx-auto leading-relaxed">
            믿을 수 있는 요양원·요양병원을 찾고 계신가요?<br />
            전국 검증된 시설 정보를 한곳에서 확인하세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/facilities"
              className="bg-amber-600 text-white px-8 py-3 rounded-full font-medium hover:bg-amber-700 transition-colors"
            >
              시설 찾아보기
            </Link>
            <Link
              href="/contact"
              className="border border-amber-600 text-amber-700 px-8 py-3 rounded-full font-medium hover:bg-amber-50 transition-colors"
            >
              시설 등록 신청
            </Link>
          </div>
        </div>
      </section>

      {/* 효밀 브랜드 배너 */}
      <section className="bg-amber-700 text-white py-10 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-amber-200 text-sm mb-1">효밀 브랜드 소개</p>
            <h2 className="text-2xl font-bold mb-2">김치유산균 콩 발효식 효밀</h2>
            <p className="text-amber-100 max-w-md">
              어르신의 장 건강과 면역력을 위한 발효 식품. 입소 시설에 납품 중입니다.
            </p>
          </div>
          <Link
            href="/brand"
            className="shrink-0 bg-white text-amber-700 px-6 py-3 rounded-full font-semibold hover:bg-amber-50 transition-colors"
          >
            효밀 자세히 보기 →
          </Link>
        </div>
      </section>

      {/* 최근 등록 시설 */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-stone-800">최근 등록 시설</h2>
          <Link href="/facilities" className="text-amber-600 hover:underline text-sm font-medium">
            전체 보기 →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentFacilities.map((facility) => (
            <FacilityCard key={facility.slug} facility={facility} />
          ))}
        </div>
      </section>

      {/* 최신 소식 */}
      {latestNews.length > 0 && (
        <section className="bg-white py-14 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-stone-800 mb-8">시설 소식</h2>
            <div className="space-y-4">
              {latestNews.map((news) => (
                <div key={news.slug} className="flex items-start gap-4 pb-4 border-b border-stone-100 last:border-0">
                  <span className={`text-xs px-2 py-1 rounded-full shrink-0 mt-1 ${
                    news.category === "행사"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }`}>
                    {news.category}
                  </span>
                  <div>
                    <p className="font-medium text-stone-800">{news.title}</p>
                    <p className="text-sm text-stone-400 mt-1">{news.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 하단 CTA */}
      <section className="py-16 px-4 text-center bg-[#F5F0E8]">
        <h2 className="text-2xl font-bold text-stone-800 mb-3">우리 시설도 소개받고 싶으신가요?</h2>
        <p className="text-stone-500 mb-6">시설 등록을 신청하시면 효밀케어 플랫폼에 소개해 드립니다.</p>
        <Link
          href="/contact"
          className="bg-amber-600 text-white px-8 py-3 rounded-full font-medium hover:bg-amber-700 transition-colors"
        >
          시설 등록 신청하기
        </Link>
      </section>
    </>
  );
}
