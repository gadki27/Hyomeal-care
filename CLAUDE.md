# 효밀케어 프로젝트 가이드

## 프로젝트 개요

**효밀** 브랜드(김치유산균 콩 발효식)의 요양시설 오프라인 영업 확대를 위한 웹사이트.
전국 요양원·요양병원을 모아 소개하는 플랫폼으로, 시설별 개인 페이지·원장님 인터뷰·새로운 소식을 담는다.

---

## 기술 스택

- **프레임워크**: Next.js 16 (App Router) + TypeScript
- **스타일**: Tailwind CSS v4
- **폰트**: Noto Sans KR (Google Fonts)
- **데이터**: 로컬 JSON(시설) + Markdown(인터뷰·뉴스) — gray-matter, remark
- **소스 루트**: `site/` 디렉토리

---

## 디렉토리 구조

```
site/
├── src/
│   ├── app/                        # Next.js App Router 페이지
│   │   ├── page.tsx                # 홈페이지
│   │   ├── facilities/
│   │   │   ├── page.tsx            # 시설 목록 (서버 컴포넌트)
│   │   │   └── [slug]/page.tsx     # 시설 상세 페이지
│   │   ├── brand/page.tsx          # 효밀 브랜드 소개
│   │   └── contact/page.tsx        # 문의하기
│   ├── components/                 # 공통 컴포넌트
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── FacilityCard.tsx
│   │   └── FacilitiesClient.tsx    # 클라이언트 필터 UI ("use client")
│   ├── data/                       # 콘텐츠 데이터 (소스 파일)
│   │   ├── facilities/             # 시설별 JSON 파일
│   │   ├── interviews/             # 원장님 인터뷰 Markdown
│   │   └── news/                   # 시설 소식 Markdown
│   └── lib/
│       ├── facilities.ts           # 데이터 로딩 유틸리티 (서버 전용)
│       └── types.ts                # TypeScript 타입 정의
└── public/
    └── images/facilities/          # 시설 이미지
```

---

## 데이터 추가 방법

### 새 시설 추가
`site/src/data/facilities/` 에 JSON 파일 추가. 파일명 = slug (영문 소문자 + 하이픈).

```json
{
  "slug": "시설명-지역",
  "name": "○○ 요양원",
  "region": "서울",
  "district": "강남구",
  "type": "요양원",
  "address": "주소",
  "phone": "02-0000-0000",
  "capacity": 60,
  "established": "2015",
  "thumbnail": "/images/facilities/파일명.jpg",
  "gallery": [],
  "director": { "name": "홍길동", "title": "원장", "photo": "" },
  "features": ["특징1", "특징2", "효밀 식단 제공"],
  "description": "시설 소개 한두 줄"
}
```

### 인터뷰 추가
`site/src/data/interviews/{slug}.md` (시설 slug와 동일한 파일명)

```markdown
---
directorName: 원장 이름
directorTitle: 원장
facilitySlug: 시설-slug
date: "YYYY-MM-DD"
---

## 질문 제목

답변 내용
```

### 시설 소식 추가
`site/src/data/news/{slug}-001.md` (slug + 번호)

```markdown
---
facilitySlug: 시설-slug
title: "소식 제목"
date: "YYYY-MM-DD"
category: "행사"
---

소식 내용
```

---

## 개발 서버

```bash
# 프로젝트 루트 (01 first project/) 에서 실행
node site/node_modules/next/dist/bin/next dev site --port 3000
```

Claude Code에서는 **launch.json의 "Next.js Dev Server"** 설정으로 자동 실행됨.

---

## 주요 규칙

- **서버/클라이언트 컴포넌트 분리 철저히**: `fs`, `path` 등 Node.js API는 서버 컴포넌트 전용.
  클라이언트 상태(`useState`, `useEffect`)가 필요하면 별도 `*Client.tsx` 파일로 분리.
- **데이터 경로**: `facilities.ts`는 `__dirname` 기반으로 경로 계산 (process.cwd() 사용 금지).
- **스타일**: Tailwind 유틸리티 클래스 우선. 커스텀 CSS는 `globals.css`에 최소한으로.
- **새 페이지 추가**: App Router 규칙 — `src/app/{경로}/page.tsx` 형식.
- **타입**: 새 데이터 구조는 반드시 `src/lib/types.ts`에 먼저 정의.
- **빌드 확인**: 코드 변경 후 `npm run build`로 빌드 오류 없는지 확인.

---

## 브랜드 가이드라인

- **메인 컬러**: amber-600 / amber-700 (효밀 브랜드 색상)
- **배경**: `#F5F0E8` (따뜻한 크림색)
- **톤앤매너**: 신뢰감 있고 따뜻한. 어르신과 가족을 위한 안심 플랫폼.
- **효밀 소개 문구**: "김치유산균 콩 발효식 효밀" — 변경 금지.
