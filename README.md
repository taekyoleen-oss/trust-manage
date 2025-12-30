# 트러스트 매니지 - 가족신탁 전문 서비스

가족신탁 전문 서비스로 재산 관리와 상속을 원활하게 지원하는 웹사이트입니다.

## 기술 스택

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN UI
- **Package Manager**: pnpm

## 시작하기

### 설치

```bash
pnpm install
```

### 개발 서버 실행

```bash
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
pnpm build
```

### 프로덕션 실행

```bash
pnpm start
```

## 프로젝트 구조

```
.
├── app/              # Next.js App Router
│   ├── layout.tsx    # 루트 레이아웃
│   ├── page.tsx      # 메인 페이지
│   └── globals.css   # 전역 스타일
├── components/        # React 컴포넌트
│   ├── ui/          # ShadCN UI 컴포넌트
│   ├── Header.tsx   # 헤더 컴포넌트
│   ├── Footer.tsx   # 푸터 컴포넌트
│   ├── Hero.tsx     # 히어로 섹션
│   ├── News.tsx     # 뉴스 섹션
│   ├── About.tsx    # 소개 섹션
│   ├── Services.tsx # 서비스 섹션
│   ├── FAQ.tsx      # FAQ 섹션
│   └── RequestForm.tsx # 자료 요청 폼
└── lib/             # 유틸리티 함수
```

## 주요 기능

- 반응형 디자인
- 무료 상담 신청
- 자료 요청 폼
- FAQ 섹션
- 뉴스 및 공지사항

## 라이선스

이 프로젝트는 비공개 프로젝트입니다.

