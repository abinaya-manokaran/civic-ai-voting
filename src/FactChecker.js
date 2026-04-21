import React, { useState } from 'react';
import './FactChecker.css';

const STATEMENTS = [
  {
    id: 1,
    text: "A new law requires you to pay a special tax to register to vote online.",
    isReal: false,
    explanation: "Registering to vote is free for all eligible citizens. There is no poll tax or fee associated with voter registration."
  },
  {
    id: 2,
    text: "You can check your voter registration status online in most states.",
    isReal: true,
    explanation: "Most states offer an online portal through the Secretary of State's office where you can securely verify your registration status."
  },
  {
    id: 3,
    text: "Mailing your ballot early guarantees it will be the first one counted.",
    isReal: false,
    explanation: "Rules vary by state. Some states allow processing early ballots before Election Day, while others forbid counting them until polls close."
  }
];

const FactChecker = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);

  const currentStatement = STATEMENTS[currentIndex];
  const hasAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === currentStatement.isReal;

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
    if (answer === currentStatement.isReal) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < STATEMENTS.length - 1) {
      setCurrentIndex(c => c + 1);
      setSelectedAnswer(null);
    } else {
      // Reached the end, reset round for now
      setCurrentIndex(0);
      setSelectedAnswer(null);
      setScore(0);
    }
  };

  const isComplete = hasAnswered && currentIndex === STATEMENTS.length - 1;

  return (
    <div className="fact-checker-container">
      <div className="fact-checker-card">
        <div className="fact-checker-header">
          <div className="game-badge">Civic Mini-game</div>
          <h2>Real or Fake?</h2>
          <div className="score-tracker">Score: {score}/{STATEMENTS.length}</div>
          <div className="progress-dots">
            {STATEMENTS.map((_, idx) => (
              <div 
                key={idx} 
                className={`dot ${idx === currentIndex ? 'active' : ''} ${idx < currentIndex ? 'completed' : ''}`}
              />
            ))}
          </div>
        </div>

        <div className="statement-box">
          <p className="statement-text">"{currentStatement.text}"</p>
        </div>

        {!hasAnswered ? (
          <div className="action-buttons fade-in-up">
            <button 
              className="btn-real"
              onClick={() => handleAnswer(true)}
            >
              Real
            </button>
            <button 
              className="btn-fake"
              onClick={() => handleAnswer(false)}
            >
              Fake
            </button>
          </div>
        ) : (
          <div className={`result-box fade-in ${isCorrect ? 'result-correct' : 'result-incorrect'}`}>
            <div className="result-header">
              <span className="result-icon">{isCorrect ? '✅' : '❌'}</span>
              <h3>{isCorrect ? 'Correct!' : 'Not quite.'}</h3>
            </div>
            <p className="truth-verdict">
              This statement is <strong>{currentStatement.isReal ? 'Real' : 'Fake'}</strong>.
            </p>
            <p className="explanation">{currentStatement.explanation}</p>
            
            <button className="next-btn" onClick={handleNext}>
              {isComplete ? 'Play Again' : 'Next Statement'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FactChecker;
