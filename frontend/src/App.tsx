import { useState } from 'react';
import { Card, Input, Button, message } from 'antd';
import { SmileOutlined, FrownOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';
import type { Category, GameState } from './types';
import './App.css';

const categories: Category[] = [
  {
    id: 'coffee',
    name: '커피',
    icon: '☕',
    correctAnswers: ['카페', '커피숍', '스타벅스', '투썸플레이스', '이디야', '빽다방', '커피빈']
  },
  {
    id: 'mart',
    name: '마트',
    icon: '🛒',
    correctAnswers: ['마트', '슈퍼마켓', '편의점', '이마트', 'GS25', 'CU', '세븐일레븐', '홈플러스', '롯데마트']
  },
  {
    id: 'movie',
    name: '영화',
    icon: '🎬',
    correctAnswers: ['영화관', '극장', 'CGV', '메가박스', '롯데시네마']
  },
  {
    id: 'book',
    name: '책',
    icon: '📚',
    correctAnswers: ['서점', '도서관', '교보문고', '영풍문고', '알라딘', '예스24']
  }
];

function App() {
  const [gameState, setGameState] = useState<GameState>({
    selectedCategory: categories[0], // 첫 화면을 커피로 설정
    userAnswer: '',
    score: 0,
    totalAttempts: 0,
    feedback: {
      show: false,
      isCorrect: false,
      message: ''
    }
  });
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [isGameComplete, setIsGameComplete] = useState(false);

  const handleCategorySelect = (category: Category) => {
    setGameState({
      ...gameState,
      selectedCategory: category,
      userAnswer: '',
      feedback: { show: false, isCorrect: false, message: '' }
    });
  };

  const handleAnswerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setGameState({
      ...gameState,
      userAnswer: e.target.value
    });
  };

  const checkAnswer = () => {
    if (!gameState.selectedCategory || !gameState.userAnswer.trim()) {
      message.warning('답을 입력해주세요!');
      return;
    }

    const userAnswerClean = gameState.userAnswer.trim().toLowerCase();
    const isCorrect = gameState.selectedCategory.correctAnswers.some(
      answer => answer.toLowerCase() === userAnswerClean || userAnswerClean.includes(answer.toLowerCase())
    );

    const newScore = isCorrect ? gameState.score + 10 : gameState.score;
    const newTotalAttempts = gameState.totalAttempts + 1;

    setGameState({
      ...gameState,
      score: newScore,
      totalAttempts: newTotalAttempts,
      feedback: {
        show: true,
        isCorrect,
        message: isCorrect
          ? '정답입니다! 🎉'
          : `오답입니다. 정답 예시: ${gameState.selectedCategory.correctAnswers.slice(0, 2).join(', ')}`
      }
    });

    if (isCorrect) {
      message.success('정답입니다! 🎉');
      setTimeout(() => {
        const nextIndex = currentCategoryIndex + 1;

        // 모든 문제를 다 풀었으면 게임 완료
        if (nextIndex >= categories.length) {
          setIsGameComplete(true);
        } else {
          // 다음 카테고리로 이동
          setCurrentCategoryIndex(nextIndex);
          setGameState({
            selectedCategory: categories[nextIndex],
            userAnswer: '',
            score: newScore,
            totalAttempts: newTotalAttempts,
            feedback: { show: false, isCorrect: false, message: '' }
          });
        }
      }, 1500);
    }
  };

  const scrollToCategory = (direction: 'left' | 'right') => {
    if (direction === 'left' && currentCategoryIndex > 0) {
      const newIndex = currentCategoryIndex - 1;
      setCurrentCategoryIndex(newIndex);
      handleCategorySelect(categories[newIndex]);
    } else if (direction === 'right' && currentCategoryIndex < categories.length - 1) {
      const newIndex = currentCategoryIndex + 1;
      setCurrentCategoryIndex(newIndex);
      handleCategorySelect(categories[newIndex]);
    }
  };

  // 게임 완료 화면
  if (isGameComplete) {
    return (
      <div className="app-container">
        <div className="game-complete">
          <div className="complete-card">
            <h1>🎉 게임 완료! 🎉</h1>
            <div className="score-summary">
              <p className="final-score">최종 점수: {gameState.score}점</p>
              <p className="total-attempts">총 시도: {gameState.totalAttempts}회</p>
              <p className="accuracy">정확도: {Math.round((gameState.score / (gameState.totalAttempts * 10)) * 100)}%</p>
            </div>
            <Button
              type="primary"
              size="large"
              onClick={() => {
                setIsGameComplete(false);
                setCurrentCategoryIndex(0);
                setGameState({
                  selectedCategory: categories[0],
                  userAnswer: '',
                  score: 0,
                  totalAttempts: 0,
                  feedback: { show: false, isCorrect: false, message: '' }
                });
              }}
              className="restart-button"
            >
              다시 시작하기
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="game-header">
        <h1>미션 1. 다음 장소의 이름을 입력하세요</h1>
        <div className="game-info">
          <p>입력: 한글자모, 방향키, 숫자 등이 포함된 터치 키보드</p>
          <p>목적: 무인 정보단말기를 이용할 수 있는 상승에 대한 정보 제공</p>
        </div>
      </div>

      <div className="carousel-section">
        {/* 왼쪽 화살표 */}
        <button
          className="arrow-button left-arrow"
          onClick={() => scrollToCategory('left')}
          disabled={currentCategoryIndex <= 0}
        >
          <LeftOutlined />
        </button>

        {/* 카테고리 카드들 */}
        <div className="cards-container">
          {categories.map((category, index) => {
            const position = index - currentCategoryIndex;
            let className = 'category-card-item';

            if (position === -1) className += ' left-small';
            else if (position === 0) className += ' center-large';
            else if (position === 1) className += ' right-small';
            else className += ' hidden';

            return (
              <div
                key={category.id}
                className={className}
                onClick={() => {
                  setCurrentCategoryIndex(index);
                  handleCategorySelect(category);
                }}
              >
                <Card className="card-inner">
                  {position === 0 ? (
                    // 중앙 카드 (크게 표시)
                    <>
                      <div className="main-icon-display">
                        <div className="icon-box-large">
                          <span className="icon-large">{category.icon}</span>
                        </div>
                        <div className="avatar-large">
                          <span className="avatar-icon-large">{category.icon}</span>
                        </div>
                      </div>
                      <div className="card-footer">
                        <span className="category-name-large">{category.name}</span>
                      </div>
                    </>
                  ) : (
                    // 작은 카드
                    <>
                      <div className="small-icon-display">
                        <div className="icon-box-small">
                          <span className="icon-small">{category.icon}</span>
                        </div>
                        <div className="avatar-small">
                          <span className="avatar-icon-small">{category.icon}</span>
                        </div>
                      </div>
                      <div className="card-footer-small">
                        <span className="category-name-small">{category.name}</span>
                      </div>
                    </>
                  )}
                </Card>
              </div>
            );
          })}
        </div>

        {/* 오른쪽 화살표 */}
        <button
          className="arrow-button right-arrow"
          onClick={() => scrollToCategory('right')}
          disabled={currentCategoryIndex >= categories.length - 1}
        >
          <RightOutlined />
        </button>
      </div>

      {/* 페이지 인디케이터 */}
      <div className="page-indicator">
        {currentCategoryIndex + 1}
      </div>

      {/* 입력 섹션 */}
      {gameState.selectedCategory && (
        <div className="answer-section">
          <div className="input-wrapper">
            <Input
              size="large"
              placeholder="장소 이름을 입력하세요"
              value={gameState.userAnswer}
              onChange={handleAnswerChange}
              onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
              className="answer-input"
            />
            <Button
              type="primary"
              size="large"
              onClick={checkAnswer}
              className="check-button"
            >
              확인
            </Button>
          </div>

          {gameState.feedback.show && (
            <div className={`feedback ${gameState.feedback.isCorrect ? 'correct' : 'incorrect'}`}>
              {gameState.feedback.isCorrect ? (
                <SmileOutlined style={{ fontSize: '24px', marginRight: '8px' }} />
              ) : (
                <FrownOutlined style={{ fontSize: '24px', marginRight: '8px' }} />
              )}
              <span>{gameState.feedback.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
