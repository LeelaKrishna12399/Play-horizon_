import React from 'react';
import { Gamepad2, Brain, Activity, Target } from 'lucide-react';

const Home = ({ onSelectGame }) => {
  return (
    <div className="home" style={{ width: '100%' }}>
      <div className="hero-banner">
        <div style={{ zIndex: 2 }}>
          <h2 className="hero-title" style={{ fontSize: '3rem', letterSpacing: '-1px' }}>
            PLAY <span>HORIZON</span>
          </h2>
          <p className="hero-subtitle" style={{ maxWidth: '26rem' }}>
            Your arcade in one place—pick a game below and start playing in seconds.
          </p>
        </div>

      </div>

      <h3 className="section-title">
        <Gamepad2 size={24} color="var(--primary)" /> 
        Available Games
      </h3>
      
      <div className="game-grid">
        
        <div className="game-card sudoku" onClick={() => onSelectGame('sudoku')}>
          <div className="game-icon" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Brain size={48} color="var(--primary, #00f0ff)" />
          </div>
          <h3>Sudoku</h3>
          <p>The ultimate test of logic and deduction. Challenge your mind.</p>
        </div>

        <div className="game-card snake" onClick={() => onSelectGame('snake')}>
          <div className="game-icon" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Activity size={48} color="var(--primary, #00f0ff)" />
          </div>
          <h3>Neon Snake</h3>
          <p>A modern twist on the Nokia classic. Fast reflexes required.</p>
        </div>

        <div className="game-card quiz" onClick={() => onSelectGame('quiz-lobby')}>
          <div className="game-icon" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Target size={48} color="var(--primary, #00f0ff)" />
          </div>
          <h3>QuizMaster</h3>
          <p>Answer rapidly. The legacy mini-game tests your knowledge.</p>
        </div>

      </div>
    
    </div>
  );
};

export default Home;
