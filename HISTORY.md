# 프로젝트 히스토리

이 파일은 프로젝트의 주요 변경사항과 이력을 기록합니다.

## 히스토리 자동 기록 규칙

프로젝트의 주요 변경사항은 다음과 같이 기록됩니다:

1. **날짜 형식**: YYYY-MM-DD
2. **변경 유형**: 
   - `[추가]`: 새로운 기능 추가
   - `[수정]`: 기존 기능 수정
   - `[삭제]`: 기능 삭제
   - `[버그 수정]`: 버그 수정
   - `[리팩토링]`: 코드 리팩토링

## 히스토리 복원 명령어

히스토리 파일을 기반으로 특정 시점으로 복원하려면:

```bash
# Git을 사용하는 경우
git log --oneline --all -- HISTORY.md
git checkout <commit-hash> -- <file-path>

# 특정 날짜의 변경사항 확인
git log --since="2025-01-01" --until="2025-01-31" -- HISTORY.md
```

## 변경 이력

### 2025-01-XX

#### [추가] 프로젝트 초기 설정
- Next.js 14 프로젝트 초기화
- TypeScript 설정
- Tailwind CSS 설정
- ShadCN UI 컴포넌트 추가

#### [추가] 기본 레이아웃 구성
- Header 컴포넌트 (반응형 네비게이션)
- Footer 컴포넌트
- 메인 레이아웃 설정

#### [추가] 메인 페이지 섹션
- Hero 섹션 (히어로 배너)
- News 섹션 (뉴스 및 공지사항)
- About 섹션 (회사 소개)
- Services 섹션 (서비스 소개)
- FAQ 섹션 (자주 묻는 질문)
- RequestForm 섹션 (자료 요청 폼)

#### [추가] UI 컴포넌트
- Button 컴포넌트
- Input 컴포넌트
- Textarea 컴포넌트
- Label 컴포넌트
- Card 컴포넌트
- Dialog 컴포넌트
- Checkbox 컴포넌트

---

## 히스토리 복원 가이드

### 특정 날짜의 상태로 복원하기

1. Git 히스토리에서 해당 날짜의 커밋 찾기:
```bash
git log --since="2025-01-01" --until="2025-01-31" --oneline
```

2. 특정 파일을 해당 커밋 상태로 복원:
```bash
git checkout <commit-hash> -- <file-path>
```

3. 특정 커밋의 전체 상태 확인:
```bash
git show <commit-hash>
```

### 특정 기능 추가 시점으로 복원하기

1. HISTORY.md에서 해당 기능의 날짜 확인
2. Git 로그에서 해당 날짜 범위의 커밋 찾기
3. 해당 커밋으로 체크아웃:
```bash
git checkout <commit-hash>
```

### 변경사항 되돌리기

```bash
# 특정 파일의 변경사항 되돌리기
git checkout HEAD -- <file-path>

# 마지막 커밋으로 되돌리기
git reset --hard HEAD

# 특정 커밋으로 되돌리기 (주의: 데이터 손실 가능)
git reset --hard <commit-hash>
```

---

## 참고사항

- 히스토리 파일은 프로젝트의 주요 변경사항을 추적하는 용도입니다
- 상세한 변경사항은 Git 커밋 히스토리를 참조하세요
- 중요한 변경사항은 반드시 이 파일에 기록하세요

