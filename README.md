# 장애학생 교육게임 - 장소 이름 맞추기

장애학생을 위한 교육용 게임 프로젝트입니다. 카테고리를 선택하고 해당 장소의 이름을 입력하여 학습할 수 있습니다.

## 프로젝트 구조

```
DisabledStudent/
├── frontend/          # React + Vite + TypeScript + Ant Design
│   ├── src/
│   │   ├── App.tsx    # 메인 게임 컴포넌트
│   │   ├── App.css    # 스타일
│   │   ├── types.ts   # TypeScript 타입 정의
│   │   └── services/
│   │       └── api.ts # API 서비스
│   └── package.json
└── backend/           # FastAPI + uv
    ├── main.py        # FastAPI 애플리케이션
    └── pyproject.toml
```

## 주요 기능

- ✅ 4가지 카테고리: 커피, 마트, 영화, 책
- ✅ 캐러셀 방식의 카테고리 선택
- ✅ 실시간 정답 확인 및 피드백
- ✅ 자동 진행 및 게임 완료 화면
- ✅ 점수 계산 시스템
- ✅ 반응형 디자인 (모바일 지원)
- ✅ 한국어 인터페이스
- ✅ 접근성을 고려한 큰 버튼과 명확한 피드백

## 실행 방법

### 1. Frontend 실행

```bash
cd frontend
npm install
npm run dev
```

Frontend는 기본적으로 `http://localhost:5173`에서 실행됩니다.

### 2. Backend 실행 (선택사항)

현재 Frontend는 독립적으로 작동하지만, Backend API도 사용 가능합니다.

```bash
cd backend
uv sync
uv run uvicorn main:app --reload
```

Backend는 기본적으로 `http://localhost:8000`에서 실행됩니다.

API 문서는 `http://localhost:8000/docs`에서 확인할 수 있습니다.

## 기술 스택

### Frontend
- **React 18** - UI 라이브러리
- **TypeScript** - 타입 안정성
- **Vite** - 빌드 도구
- **Ant Design** - UI 컴포넌트 라이브러리
- **Axios** - HTTP 클라이언트

### Backend
- **FastAPI** - 웹 프레임워크
- **uv** - Python 패키지 관리자
- **Pydantic** - 데이터 검증
- **Uvicorn** - ASGI 서버

## 게임 방법

1. 게임 시작 시 첫 번째 카테고리(커피)가 자동으로 선택됩니다
2. 선택한 카테고리에 해당하는 장소 이름을 입력합니다
   - 예: "커피" 선택 → "카페", "스타벅스", "커피숍" 등
3. "확인" 버튼을 클릭하거나 Enter 키를 눌러 정답을 제출합니다
4. 정답이면 10점을 획득하고 자동으로 다음 카테고리로 이동합니다
5. 오답이면 정답 예시를 확인하고 다시 시도할 수 있습니다
6. 모든 카테고리를 완료하면 최종 점수가 표시됩니다

## 카테고리별 정답 예시

### ☕ 커피
카페, 커피숍, 스타벅스, 투썸플레이스, 이디야, 빽다방, 커피빈

### 🛒 마트
마트, 슈퍼마켓, 편의점, 이마트, GS25, CU, 세븐일레븐, 홈플러스, 롯데마트

### 🎬 영화
영화관, 극장, CGV, 메가박스, 롯데시네마

### 📚 책
서점, 도서관, 교보문고, 영풍문고, 알라딘, 예스24

## 개발 정보

- Node.js 버전: 16 이상 권장
- Python 버전: 3.10 이상
- 브라우저: 최신 버전의 Chrome, Firefox, Safari, Edge

## 라이선스

이 프로젝트는 교육 목적으로 개발되었습니다.
