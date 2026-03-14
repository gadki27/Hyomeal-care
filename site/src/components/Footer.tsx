import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-stone-800 text-stone-300 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="text-white font-bold text-lg mb-2">효밀케어</p>
          <p className="text-sm leading-relaxed">
            김치유산균 콩 발효식 효밀 브랜드가 운영하는<br />
            전국 요양시설 안내 플랫폼입니다.
          </p>
        </div>
        <div>
          <p className="text-white font-semibold mb-3">바로가기</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/facilities" className="hover:text-amber-400 transition-colors">시설 찾기</Link></li>
            <li><Link href="/brand" className="hover:text-amber-400 transition-colors">효밀 소개</Link></li>
            <li><Link href="/contact" className="hover:text-amber-400 transition-colors">문의하기</Link></li>
            <li><Link href="/contact" className="hover:text-amber-400 transition-colors">시설 등록 신청</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-3">효밀 브랜드</p>
          <p className="text-sm leading-relaxed">
            김치유산균 콩 발효식 효밀은 어르신의 장 건강과 면역력을 위한 발효 식품 브랜드입니다.
          </p>
          <p className="text-sm mt-3">
            납품 문의:{" "}
            <a href="mailto:info@hyomil.kr" className="hover:text-amber-400 transition-colors">
              info@hyomil.kr
            </a>
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-8 pt-8 border-t border-stone-700 text-center text-sm text-stone-500">
        © 2025 효밀케어. All rights reserved.
      </div>
    </footer>
  );
}
