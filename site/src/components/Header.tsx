"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-amber-700">효밀케어</span>
          <span className="text-sm text-stone-500 hidden sm:block">전국 요양시설 안내</span>
        </Link>

        {/* 데스크탑 네비 */}
        <nav className="hidden md:flex items-center gap-6 text-stone-700 font-medium">
          <Link href="/facilities" className="hover:text-amber-700 transition-colors">시설 찾기</Link>
          <Link href="/brand" className="hover:text-amber-700 transition-colors">효밀 소개</Link>
          <Link href="/contact" className="hover:text-amber-700 transition-colors">문의하기</Link>
          <Link
            href="/contact"
            className="bg-amber-600 text-white px-4 py-2 rounded-full text-sm hover:bg-amber-700 transition-colors"
          >
            시설 등록 신청
          </Link>
        </nav>

        {/* 모바일 햄버거 */}
        <button
          className="md:hidden text-stone-700"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴 열기"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* 모바일 메뉴 */}
      {menuOpen && (
        <nav className="md:hidden bg-white border-t border-stone-100 px-4 py-4 flex flex-col gap-4 text-stone-700">
          <Link href="/facilities" onClick={() => setMenuOpen(false)} className="hover:text-amber-700">시설 찾기</Link>
          <Link href="/brand" onClick={() => setMenuOpen(false)} className="hover:text-amber-700">효밀 소개</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="hover:text-amber-700">문의하기</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="bg-amber-600 text-white px-4 py-2 rounded-full text-sm text-center">
            시설 등록 신청
          </Link>
        </nav>
      )}
    </header>
  );
}
