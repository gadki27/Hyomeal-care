"use client";

import { useState, useMemo } from "react";
import FacilityCard from "@/components/FacilityCard";
import type { Facility } from "@/lib/types";

const REGIONS = ["전체", "서울", "부산", "인천", "대전", "광주", "대구", "경기", "전북", "경남", "충북"];
const TYPES = ["전체", "요양원", "요양병원"];

interface Props {
  facilities: Facility[];
}

export default function FacilitiesClient({ facilities }: Props) {
  const [region, setRegion] = useState("전체");
  const [type, setType] = useState("전체");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return facilities.filter((f) => {
      if (region !== "전체" && f.region !== region) return false;
      if (type !== "전체" && f.type !== type) return false;
      if (query && !f.name.includes(query) && !f.district.includes(query)) return false;
      return true;
    });
  }, [facilities, region, type, query]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-stone-800 mb-2">시설 찾기</h1>
      <p className="text-stone-500 mb-8">전국 요양원·요양병원을 지역별로 찾아보세요.</p>

      {/* 필터 */}
      <div className="bg-white rounded-2xl p-5 mb-8 shadow-sm border border-stone-100 space-y-4">
        <input
          type="text"
          placeholder="시설명 또는 지역 검색..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-400"
        />
        <div className="flex flex-wrap gap-2">
          {REGIONS.map((r) => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                region === r ? "bg-amber-600 text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                type === t ? "bg-stone-700 text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <p className="text-stone-500 text-sm mb-4">{filtered.length}개 시설</p>
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-stone-400">
          <p className="text-4xl mb-4">🔍</p>
          <p>검색 결과가 없습니다.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((f) => (
            <FacilityCard key={f.slug} facility={f} />
          ))}
        </div>
      )}
    </div>
  );
}
