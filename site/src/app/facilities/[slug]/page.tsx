import { notFound } from "next/navigation";
import Link from "next/link";
import { getFacilityBySlug, getInterviewBySlug, getNewsByFacility, getAllFacilities } from "@/lib/facilities";

export async function generateStaticParams() {
  const facilities = getAllFacilities();
  return facilities.map((f) => ({ slug: f.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function FacilityDetailPage({ params }: Props) {
  const { slug } = await params;
  const facility = getFacilityBySlug(slug);
  if (!facility) notFound();

  const interview = await getInterviewBySlug(slug);
  const news = await getNewsByFacility(slug);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* 뒤로가기 */}
      <Link href="/facilities" className="text-stone-400 hover:text-amber-600 text-sm mb-6 inline-block transition-colors">
        ← 시설 목록으로
      </Link>

      {/* 헤더 */}
      <div className="bg-white rounded-2xl p-8 mb-6 shadow-sm border border-stone-100">
        <div className="flex items-center gap-3 mb-4">
          <span className={`text-sm px-3 py-1 rounded-full font-medium ${
            facility.type === "요양원" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
          }`}>
            {facility.type}
          </span>
          <span className="text-stone-400 text-sm">{facility.region} · {facility.district}</span>
        </div>
        <h1 className="text-3xl font-bold text-stone-800 mb-3">{facility.name}</h1>
        <p className="text-stone-600 leading-relaxed mb-6">{facility.description}</p>

        {/* 기본 정보 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex gap-2 text-stone-600">
            <span className="text-stone-400">주소</span>
            <span>{facility.address}</span>
          </div>
          <div className="flex gap-2 text-stone-600">
            <span className="text-stone-400">전화</span>
            <a href={`tel:${facility.phone}`} className="hover:text-amber-600">{facility.phone}</a>
          </div>
          <div className="flex gap-2 text-stone-600">
            <span className="text-stone-400">수용 인원</span>
            <span>{facility.capacity}명</span>
          </div>
          <div className="flex gap-2 text-stone-600">
            <span className="text-stone-400">개원</span>
            <span>{facility.established}년</span>
          </div>
        </div>

        {/* 특징 */}
        <div className="mt-5 flex flex-wrap gap-2">
          {facility.features.map((f) => (
            <span key={f} className="bg-amber-50 text-amber-700 text-xs px-3 py-1.5 rounded-full">
              {f}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 왼쪽: 인터뷰 + 뉴스 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 원장님 인터뷰 */}
          {interview && (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center text-2xl">
                  👩‍⚕️
                </div>
                <div>
                  <p className="font-bold text-stone-800">{interview.directorName}</p>
                  <p className="text-stone-400 text-sm">{interview.directorTitle}</p>
                </div>
              </div>
              <h2 className="text-lg font-bold text-stone-800 mb-4">원장님 인터뷰</h2>
              <div
                className="prose text-stone-600 text-sm"
                dangerouslySetInnerHTML={{ __html: interview.content }}
              />
            </div>
          )}

          {/* 새로운 소식 */}
          {news.length > 0 && (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100">
              <h2 className="text-lg font-bold text-stone-800 mb-5">시설 소식</h2>
              <div className="space-y-4">
                {news.map((item) => (
                  <div key={item.slug} className="pb-4 border-b border-stone-100 last:border-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        item.category === "행사" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                      }`}>
                        {item.category}
                      </span>
                      <span className="text-xs text-stone-400">{item.date}</span>
                    </div>
                    <p className="font-medium text-stone-800 mb-1">{item.title}</p>
                    <div
                      className="text-sm text-stone-500 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: item.content }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 오른쪽: 효밀 사이드 배너 */}
        <div className="space-y-4">
          <div className="bg-amber-700 text-white rounded-2xl p-6 sticky top-24">
            <p className="text-amber-200 text-xs mb-2">이 시설이 선택한 식품</p>
            <h3 className="text-lg font-bold mb-2">효밀 발효식품</h3>
            <p className="text-amber-100 text-sm leading-relaxed mb-4">
              김치유산균 콩 발효식 효밀로 어르신의 건강을 지킵니다.
            </p>
            <Link
              href="/brand"
              className="block text-center bg-white text-amber-700 py-2 rounded-xl text-sm font-semibold hover:bg-amber-50 transition-colors"
            >
              효밀 자세히 보기
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm">
            <h3 className="font-bold text-stone-800 mb-3">입소 문의</h3>
            <p className="text-sm text-stone-500 mb-3">시설 입소를 원하시면 아래로 연락 주세요.</p>
            <a
              href={`tel:${facility.phone}`}
              className="block text-center bg-amber-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-amber-700 transition-colors"
            >
              📞 {facility.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
