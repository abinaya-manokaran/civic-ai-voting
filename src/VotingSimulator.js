import React, { useState, useEffect } from 'react';
import './VotingSimulator.css';

export const CANDIDATES = [
  { id: 'candidate-1', name: 'Eleanor Vance', party: 'Progressive Party', color: '#6366f1' },
  { id: 'candidate-2', name: 'Marcus Thorne', party: 'Conservative Coalition', color: '#10b981' },
  { id: 'candidate-3', name: 'Sarah Jenkins', party: 'Independent', color: '#f59e0b' }
];

const VotingSimulator = ({ results, setResults }) => {
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);



  // 🔥 Simulated live voting (makes it realistic)
  useEffect(() => {
    const interval = setInterval(() => {
      const randomCandidate =
        CANDIDATES[Math.floor(Math.random() * CANDIDATES.length)].id;

      setResults(prev => ({
        ...prev,
        [randomCandidate]: prev[randomCandidate] + 1
      }));
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const handleVote = () => {
    if (!selectedCandidate || hasVoted) return;

    setResults(prev => ({
      ...prev,
      [selectedCandidate]: prev[selectedCandidate] + 1
    }));

    setHasVoted(true);
  };

  const resetVoting = () => {
    setSelectedCandidate(null);
    setHasVoted(false);
    setResults({
      'candidate-1': 0,
      'candidate-2': 0,
      'candidate-3': 0
    });
  };

  const totalVotes = Object.values(results).reduce((a, b) => a + b, 0);

  const sortedCandidates = [...CANDIDATES].sort(
    (a, b) => results[b.id] - results[a.id]
  );

  return (
    <div className="voting-container">
      <div className="voting-card">

        <div className="voting-header">
          <div className="header-icon">🗳️</div>
          <h2>Mayoral Election</h2>
          <p>Live democratic voting simulation</p>
        </div>

        {!hasVoted ? (
          <div className="voting-content">

            <div className="candidate-list">
              {CANDIDATES.map(candidate => (
                <div
                  key={candidate.id}
                  className={`candidate-card ${
                    selectedCandidate === candidate.id ? 'selected' : ''
                  }`}
                  onClick={() => setSelectedCandidate(candidate.id)}
                  style={
                    selectedCandidate === candidate.id
                      ? { borderColor: candidate.color }
                      : {}
                  }
                >
                  <div className="candidate-info">
                    <h3>{candidate.name}</h3>
                    <span
                      className="party-badge"
                      style={{
                        color: candidate.color,
                        backgroundColor: `${candidate.color}15`
                      }}
                    >
                      {candidate.party}
                    </span>
                  </div>

                  <div
                    className="radio-circle"
                    style={
                      selectedCandidate === candidate.id
                        ? { borderColor: candidate.color }
                        : {}
                    }
                  >
                    {selectedCandidate === candidate.id && (
                      <div
                        className="radio-inner"
                        style={{ backgroundColor: candidate.color }}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button
              className={`vote-button ${!selectedCandidate ? 'disabled' : ''}`}
              onClick={handleVote}
              disabled={!selectedCandidate}
            >
              Cast Vote
            </button>
          </div>
        ) : (
          <div className="results-content fade-in">

            <div className="success-banner">
              <span>✓</span>
              <span>Your vote has been recorded successfully</span>
            </div>

            <h3>Live Election Results</h3>
            <p className="total-votes">
              {totalVotes} votes cast so far
            </p>

            {totalVotes < 5 ? (
              <p style={{ opacity: 0.7 }}>
                Waiting for more votes to stabilize results...
              </p>
            ) : null}

            <div className="results-list">

              {sortedCandidates.map((candidate, index) => {
                const votes = results[candidate.id];

                const percentage =
                  totalVotes > 0
                    ? ((votes / totalVotes) * 100).toFixed(1)
                    : 0;

                const isLeading = index === 0 && totalVotes >= 5;

                return (
                  <div
                    key={candidate.id}
                    className={`result-item ${isLeading ? 'winner' : ''}`}
                  >
                    <div className="result-header">
                      <span>
                        {candidate.name}{' '}
                        {isLeading && (
                          <span className="winner-badge">Leading</span>
                        )}
                      </span>

                      <span>{percentage}%</span>
                    </div>

                    <div className="progress-bar-bg">
                      <div
                        className="progress-bar-fill"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: candidate.color
                        }}
                      />
                    </div>

                    <div className="result-votes">
                      {votes} votes
                    </div>
                  </div>
                );
              })}

            </div>

            <button className="reset-btn" onClick={resetVoting}>
              Restart Voting
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VotingSimulator;