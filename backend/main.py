from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI(title="장애학생 교육게임 API")

# CORS 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 데이터 모델
class Category(BaseModel):
    id: str
    name: str
    icon: str
    correctAnswers: List[str]

class AnswerCheck(BaseModel):
    categoryId: str
    userAnswer: str

class AnswerResponse(BaseModel):
    isCorrect: bool
    message: str
    correctAnswers: List[str]

# 카테고리 데이터
categories = [
    {
        "id": "coffee",
        "name": "커피",
        "icon": "☕",
        "correctAnswers": ["카페", "커피숍", "스타벅스", "투썸플레이스", "이디야", "빽다방", "커피빈"]
    },
    {
        "id": "mart",
        "name": "마트",
        "icon": "🛒",
        "correctAnswers": ["마트", "슈퍼마켓", "편의점", "이마트", "GS25", "CU", "세븐일레븐", "홈플러스", "롯데마트"]
    },
    {
        "id": "movie",
        "name": "영화",
        "icon": "🎬",
        "correctAnswers": ["영화관", "극장", "CGV", "메가박스", "롯데시네마"]
    },
    {
        "id": "book",
        "name": "책",
        "icon": "📚",
        "correctAnswers": ["서점", "도서관", "교보문고", "영풍문고", "알라딘", "예스24"]
    }
]

@app.get("/")
async def root():
    return {"message": "장애학생 교육게임 API"}

@app.get("/api/categories", response_model=List[Category])
async def get_categories():
    """모든 카테고리 조회"""
    return categories

@app.post("/api/check-answer", response_model=AnswerResponse)
async def check_answer(answer_check: AnswerCheck):
    """정답 확인"""
    # 카테고리 찾기
    category = next((c for c in categories if c["id"] == answer_check.categoryId), None)

    if not category:
        return AnswerResponse(
            isCorrect=False,
            message="카테고리를 찾을 수 없습니다.",
            correctAnswers=[]
        )

    # 정답 확인
    user_answer_clean = answer_check.userAnswer.strip().lower()
    is_correct = any(
        ans.lower() == user_answer_clean or user_answer_clean in ans.lower()
        for ans in category["correctAnswers"]
    )

    if is_correct:
        return AnswerResponse(
            isCorrect=True,
            message="정답입니다! 🎉",
            correctAnswers=category["correctAnswers"]
        )
    else:
        return AnswerResponse(
            isCorrect=False,
            message=f"오답입니다. 정답 예시: {', '.join(category['correctAnswers'][:2])}",
            correctAnswers=category["correctAnswers"]
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
