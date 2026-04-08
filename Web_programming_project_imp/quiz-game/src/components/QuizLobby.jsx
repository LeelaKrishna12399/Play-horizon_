import React from 'react';
import { Zap, Trophy } from 'lucide-react';

const QuizLobby = ({ onStart, onLeaderboard, onBack }) => {
  return (
    <div className="card quiz-lobby">
      <button type="button" className="btn btn-secondary quiz-lobby-back" onClick={onBack}>
        Back to Arcade
      </button>

      <header className="quiz-lobby-header">
        <h2 className="quiz-lobby-title">Knowledge Check</h2>
        <p className="quiz-lobby-subtitle">The legacy quiz mode. Select your difficulty.</p>
      </header>

      <div className="quiz-lobby-body">
        <div className="difficulty-grid">
          <div className="diff-card easy" onClick={() => onStart('easy')}>
            <h3 style={{ marginTop: 0 }}>Easy</h3>
            <span className="time-limit">20s per question</span>
          </div>
          <div className="diff-card medium" onClick={() => onStart('medium')}>
            <h3 style={{ marginTop: 0 }}>Medium</h3>
            <span className="time-limit">12s per question</span>
          </div>
          <div className="diff-card hard" onClick={() => onStart('hard')}>
            <h3 style={{ marginTop: 0 }}>Hard</h3>
            <span className="time-limit">8s per question</span>
          </div>
        </div>

        <div className="hint-box quiz-lobby-hint">
          <Zap size={16} className="hint-icon" style={{ color: 'var(--accent)' }} />
          <span>Harder modes reward you with higher score multipliers.</span>
        </div>

        <div className="action-row quiz-lobby-actions">
          <button type="button" className="btn btn-secondary massive" onClick={onLeaderboard}>
            <Trophy size={20} /> View Quiz Leaderboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizLobby;
