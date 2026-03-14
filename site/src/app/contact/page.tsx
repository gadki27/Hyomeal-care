import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "문의하기 | 효밀케어",
  description: "시설 등록 신청 및 효밀 제품 납품 문의.",
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-stone-800 mb-2">문의하기</h1>
      <p className="text-stone-500 mb-10">시설 등록 신청 또는 효밀 납품 문의를 남겨주세요. 빠르게 연락 드리겠습니다.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {/* 시설 등록 신청 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
          <div className="text-3xl mb-3">🏥</div>
          <h2 className="font-bold text-stone-800 text-lg mb-2">시설 등록 신청</h2>
          <p className="text-stone-500 text-sm leading-relaxed">
            효밀케어 플랫폼에 시설을 소개하고 싶으신 원장님, 아래 양식을 작성해 주세요.
          </p>
        </div>
        {/* 납품 문의 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
          <div className="text-3xl mb-3">🛒</div>
          <h2 className="font-bold text-stone-800 text-lg mb-2">효밀 납품 문의</h2>
          <p className="text-stone-500 text-sm leading-relaxed">
            효밀 발효 식품을 시설 식단에 도입하고 싶으신 경우 문의해 주세요.
          </p>
        </div>
      </div>

      {/* 문의 폼 */}
      <form
        action="https://formspree.io/f/placeholder"
        method="POST"
        className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100 space-y-5"
      >
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">문의 유형 *</label>
          <select
            name="type"
            required
            className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-400 bg-white"
          >
            <option value="">선택해 주세요</option>
            <option value="시설 등록 신청">시설 등록 신청</option>
            <option value="효밀 납품 문의">효밀 납품 문의</option>
            <option value="기타 문의">기타 문의</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">성함 *</label>
            <input
              type="text"
              name="name"
              required
              placeholder="홍길동"
              className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">연락처 *</label>
            <input
              type="tel"
              name="phone"
              required
              placeholder="010-0000-0000"
              className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">이메일</label>
          <input
            type="email"
            name="email"
            placeholder="email@example.com"
            className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">시설명</label>
          <input
            type="text"
            name="facility"
            placeholder="○○요양원"
            className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">문의 내용 *</label>
          <textarea
            name="message"
            required
            rows={5}
            placeholder="문의하실 내용을 자유롭게 작성해 주세요."
            className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-400 resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-amber-600 text-white py-3 rounded-xl font-semibold hover:bg-amber-700 transition-colors"
        >
          문의 보내기
        </button>

        <p className="text-xs text-stone-400 text-center">
          영업일 기준 1~2일 내에 답변 드립니다.
        </p>
      </form>
    </div>
  );
}
