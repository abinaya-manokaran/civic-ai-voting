import React from 'react';
import './ElectionProcess.css';

const STEPS = [
  {
    id: 1,
    title: 'Registration',
    description: 'Citizens register to vote by providing valid identification and confirming their eligibility.',
    icon: '📝',
    color: '#3b82f6'
  },
  {
    id: 2,
    title: 'Campaigning',
    description: 'Candidates present their platforms, debate issues, and rally support from the public.',
    icon: '📣',
    color: '#8b5cf6'
  },
  {
    id: 3,
    title: 'Voting',
    description: 'Registered voters cast their secure ballots at polling stations or via mail-in voting.',
    icon: '🗳️',
    color: '#10b981'
  },
  {
    id: 4,
    title: 'Counting',
    description: 'Election officials securely count and tally all submitted ballots with strict oversight.',
    icon: '📊',
    color: '#f59e0b'
  },
  {
    id: 5,
    title: 'Results',
    description: 'Final tallies are officialized, winners are declared, and the transition of power begins.',
    icon: '🏆',
    color: '#ef4444'
  }
];

const ElectionProcess = () => {
  return (
    <div className="process-container">
      <div className="process-header">
        <h2>The Election Lifecycle</h2>
        <p>Understanding the democratic process step by step</p>
      </div>

      <div className="process-timeline">
        {STEPS.map((step, index) => (
          <div className="process-card-wrapper" key={step.id}>
            <div className="process-card" style={{ '--accent-color': step.color }}>
              <div className="card-icon" style={{ backgroundColor: `${step.color}15`, color: step.color }}>
                {step.icon}
              </div>
              <div className="step-number">{step.id}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
            {index < STEPS.length - 1 && (
              <div className="process-connector">
                <div className="connector-line"></div>
                <div className="connector-arrow">▶</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ElectionProcess;
