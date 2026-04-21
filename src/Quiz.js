import React, { useState } from 'react';
import './Quiz.css';

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What is the minimum voting age in the United States?",
    options: ["16 years old", "18 years old", "21 years old", "25 years old"],
    correctAnswer: 1 // index of "18 years old"
  },
  {
    id: 2,
    question: "Which branch of the government is responsible for making laws?",
    options: ["Executive", "Judicial", "Administrative", "Legislative"],
    correctAnswer: 3
  },
  {
    id: 3,
    question: "How many U.S. Senators are there in Congress?",
    options: ["50", "100", "435", "200"],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "Who is the Commander in Chief of the military?",
    options: ["The Secretary of Defense", "The Attorney General", "The President", "The Chief Justice"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What do we call the first ten amendments to the Constitution?",
    options: ["The Preamble", "The Declaration of Independence", "The Articles of Confederation", "The Bill of Rights"],
    correctAnswer: 3
  }
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleOptionClick = (index) => {
    if (selectedOption !== null) return; // Prevent multiple clicks
    setSelectedOption(index);
    
    if (index === QUIZ_QUESTIONS[currentQuestion].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(c => c + 1);
      setSelectedOption(null);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setShowResults(false);
  };

  const getScoreMessage = () => {
    const percentage = score / QUIZ_QUESTIONS.length;
    if (percentage === 1) return "Outstanding! You're a true civic expert.";
    if (percentage >= 0.8) return "Great job! You know your government well.";
    if (percentage >= 0.6) return "Good effort. Brushing up on a few facts might help!";
    return "Time to hit the books and learn more about civics!";
  };

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        {showResults ? (
          <div className="quiz-summary slide-in">
            <div className="trophy-icon">🏆</div>
            <h2>Quiz Completed!</h2>
            <div className="score-display">
              <span className="score-number">{score}</span>
              <span className="score-out-of">/ {QUIZ_QUESTIONS.length}</span>
            </div>
            <p className="score-message">{getScoreMessage()}</p>
            <button className="restart-btn" onClick={handleRestart}>
              Retake Quiz
            </button>
          </div>
        ) : (
          <div className="quiz-active">
            <div className="quiz-header">
              <span className="question-count">Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}</span>
              <div className="quiz-progress-bar">
                <div 
                  className="quiz-progress-fill" 
                  style={{ width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>
            
            <h3 className="question-text">
              {QUIZ_QUESTIONS[currentQuestion].question}
            </h3>
            
            <div className="options-grid">
              {QUIZ_QUESTIONS[currentQuestion].options.map((option, index) => {
                let optionClass = "quiz-option";
                if (selectedOption !== null) {
                  if (index === QUIZ_QUESTIONS[currentQuestion].correctAnswer) {
                    optionClass += " correct";
                  } else if (index === selectedOption) {
                    optionClass += " incorrect";
                  } else {
                    optionClass += " disabled";
                  }
                }
                
                return (
                  <button 
                    key={index}
                    className={optionClass}
                    onClick={() => handleOptionClick(index)}
                    disabled={selectedOption !== null}
                  >
                    <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                    <span className="option-text">{option}</span>
                    {selectedOption !== null && index === QUIZ_QUESTIONS[currentQuestion].correctAnswer && (
                      <span className="option-icon">✓</span>
                    )}
                    {selectedOption === index && index !== QUIZ_QUESTIONS[currentQuestion].correctAnswer && (
                      <span className="option-icon">✗</span>
                    )}
                  </button>
                );
              })}
            </div>
            
            {selectedOption !== null && (
              <button className="next-question-btn fade-in" onClick={handleNextQuestion}>
                {currentQuestion === QUIZ_QUESTIONS.length - 1 ? 'Show Results' : 'Next Question'} 
                <span className="arrow">→</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
