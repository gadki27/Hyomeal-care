import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "효밀 브랜드 소개 | 효밀케어",
  description: "김치유산균 콩 발효식 효밀 브랜드 소개. 어르신의 장 건강과 면역력을 위한 발효 식품.",
};

export default function BrandPage() {
  return (
    <div>
      {/* 히어로 */}
      <section className="bg-gradient-to-br from-amber-700 to-amber-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-200 text-sm mb-3 tracking-widest uppercase">Hyomil Brand</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-5">김치유산균 콩 발효식</h1>
          <p className="text-3xl font-light text-amber-100 mb-6">효밀</p>
          <p className="text-amber-100 text-lg max-w-xl mx-auto leading-relaxed">
            전통 발효의 지혜와 현대 영양 과학이 만나<br />
            어르신의 건강한 식탁을 완성합니다.
          </p>
        </div>
      </section>

      {/* 브랜드 스토리 */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-stone-800 mb-6">효밀 이야기</h2>
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100 leading-relaxed text-stone-600 space-y-4">
          <p>
            효밀은 <strong className="text-stone-800">김치유산균</strong>과 <strong className="text-stone-800">콩 발효</strong>의 장점을 결합한 혁신적인 발효 식품입니다. 우리 선조들이 수천 년간 먹어온 김치와 된장의 발효 원리를 현대 식품 과학으로 재해석했습니다.
          </p>
          <p>
            어르신들은 나이가 들수록 장내 유익균이 감소하고 소화 기능이 약해집니다. 효밀의 풍부한 유산균과 식물성 단백질은 장 건강 개선, 면역력 강화, 소화 촉진에 도움을 줍니다.
          </p>
          <p>
            전국 요양시설에서 효밀 식단을 도입한 이후, 어르신들의 소화 기능 개선과 활력 향상이 보고되고 있습니다.
          </p>
        </div>
      </section>

      {/* 제품 특징 */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-stone-800 mb-10 text-center">효밀의 특장점</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "🦠",
                title: "김치유산균",
                desc: "국내 전통 김치에서 추출한 유산균으로 장내 환경을 개선하고 면역력을 높입니다.",
              },
              {
                icon: "🫘",
                title: "콩 발효 단백질",
                desc: "소화가 쉬운 발효 식물성 단백질로 어르신의 근육 유지와 에너지 공급에 도움을 줍니다.",
              },
              {
                icon: "🌾",
                title: "발효 곡물",
                desc: "발효 과정을 통해 소화 흡수율을 높인 영양 풍부한 곡물 식품입니다.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-[#F5F0E8] rounded-2xl p-6 text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-stone-800 text-lg mb-2">{item.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 요양시설 납품 */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-amber-700 text-white rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl font-bold mb-3">요양시설 납품 문의</h2>
          <p className="text-amber-100 mb-6 leading-relaxed">
            효밀 제품을 요양시설에 도입하고 싶으신가요?<br />
            시설 규모와 필요에 맞는 맞춤 식단을 제안해 드립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="bg-white text-amber-700 px-6 py-3 rounded-full font-semibold text-center hover:bg-amber-50 transition-colors"
            >
              납품 문의하기
            </Link>
            <a
              href="mailto:info@hyomil.kr"
              className="border border-white text-white px-6 py-3 rounded-full font-medium text-center hover:bg-amber-600 transition-colors"
            >
              info@hyomil.kr
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
