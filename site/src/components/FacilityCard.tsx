import Link from "next/link";
import type { Facility } from "@/lib/types";

interface Props {
  facility: Facility;
}

export default function FacilityCard({ facility }: Props) {
  return (
    <Link href={`/facilities/${facility.slug}`} className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-stone-100">
      {/* 썸네일 */}
      <div className="h-48 bg-amber-50 flex items-center justify-center overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-amber-100 to-stone-100 flex items-center justify-center">
          <span className="text-4xl">🏥</span>
        </div>
      </div>

      {/* 내용 */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
            facility.type === "요양원"
              ? "bg-green-100 text-green-700"
              : "bg-blue-100 text-blue-700"
          }`}>
            {facility.type}
          </span>
          <span className="text-xs text-stone-400">{facility.region} · {facility.district}</span>
        </div>

        <h3 className="font-bold text-stone-800 text-lg group-hover:text-amber-700 transition-colors mb-1">
          {facility.name}
        </h3>
        <p className="text-sm text-stone-500 line-clamp-2 mb-3">{facility.description}</p>

        <div className="flex items-center gap-2 flex-wrap">
          {facility.features.slice(0, 2).map((f) => (
            <span key={f} className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded-full">
              {f}
            </span>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-stone-100 text-sm text-stone-500 flex justify-between items-center">
          <span>수용 {facility.capacity}명</span>
          <span className="text-amber-600 font-medium group-hover:underline">자세히 보기 →</span>
        </div>
      </div>
    </Link>
  );
}
