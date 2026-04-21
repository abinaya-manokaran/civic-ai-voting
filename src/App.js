import React, { useState } from 'react';
import Chatbot from './Chatbot';
import VotingSimulator from './VotingSimulator';
import ElectionProcess from './ElectionProcess';
import FactChecker from './FactChecker';
import Quiz from './Quiz';
import './App.css';

function App() {
  const [results, setResults] = useState({
    'candidate-1': 0,
    'candidate-2': 0,
    'candidate-3': 0
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', background: '#f8fafc', minHeight: '100vh', padding: '2rem 0' }}>
      <ElectionProcess />
      <FactChecker />
      <Quiz />
      <VotingSimulator results={results} setResults={setResults} />
      <Chatbot results={results} />
    </div>
  );
}

export default App;