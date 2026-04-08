import React, { useState } from 'react';
import Quiz from './components/Quiz';
import Home from './components/Home';
import Leaderboard from './components/Leaderboard';
import Sudoku from './components/Sudoku';
import Snake from './components/Snake';
import QuizLobby from './components/QuizLobby';
import { Home as HomeIcon } from 'lucide-react';
import brandLogo from './assets/dark_logo.png';

export default function App() {
  const [view, setView] = useState('home'); // home, sudoku, snake, quiz, quiz-lobby, leaderboard
  const [difficulty, setDifficulty] = useState('medium');

  function startQuiz(level) {
    setDifficulty(level);
    setView('quiz');
  }

  function handleSelectGame(gameView) {
    setView(gameView);
  }

  return (
    <div className="app">
      <header className="top-nav">
        <div className="brand" onClick={() => setView('home')} style={{ cursor: 'pointer' }}>
          <img src={brandLogo} alt="Logo" style={{ width: '40px', height: '40px', objectFit: 'contain', mixBlendMode: 'screen', filter: 'drop-shadow(0 0 8px rgba(0,240,255,0.6))' }} />
          <span className="brand-text">Play Horizon</span>
        </div>
        <nav className="nav-links">
          <button className={`nav-btn ${view === 'home' ? 'active' : ''}`} onClick={() => setView('home')}>
            <HomeIcon size={18} /> <span className="hide-mobile">Arcade</span>
          </button>
        </nav>
      </header>

      <main className="main-content" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
        {view === 'home' && <Home onSelectGame={handleSelectGame} />}
        {view === 'sudoku' && <Sudoku onQuit={() => setView('home')} />}
        {view === 'snake' && <Snake onQuit={() => setView('home')} />}
        {view === 'quiz-lobby' && (
          <QuizLobby 
            onStart={startQuiz} 
            onLeaderboard={() => setView('leaderboard')} 
            onBack={() => setView('home')} 
          />
        )}
        {view === 'quiz' && (
          <Quiz 
            difficulty={difficulty} 
            onQuit={() => setView('quiz-lobby')} 
            onFinished={() => setView('leaderboard')} 
          />
        )}
        {view === 'leaderboard' && <Leaderboard onBack={() => setView('quiz-lobby')} />}
      </main>
    </div>
  );
}
