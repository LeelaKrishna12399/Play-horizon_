import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, RefreshCw, CheckCircle } from 'lucide-react';

const generateEmptyBoard = () => Array(9).fill().map(() => Array(9).fill(0));

const isValid = (board, row, col, num) => {
  for (let x = 0; x < 9; x++) {
    if (board[row][x] === num || board[x][col] === num) return false;
  }
  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i + startRow][j + startCol] === num) return false;
    }
  }
  return true;
};

const solveBoard = (board) => {
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (board[i][j] === 0) {
        // Randomize order for different puzzles
        const nums = [1,2,3,4,5,6,7,8,9].sort(() => Math.random() - 0.5);
        for (let num of nums) {
          if (isValid(board, i, j, num)) {
            board[i][j] = num;
            if (solveBoard(board)) return true;
            board[i][j] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
};

const createPuzzle = (difficulty) => {
  const board = generateEmptyBoard();
  solveBoard(board);
  const puzzle = board.map(row => [...row]);
  
  let removeCount = 30; // Medium
  if (difficulty === 'easy') removeCount = 20;
  if (difficulty === 'hard') removeCount = 45;

  let attempts = removeCount;
  while (attempts > 0) {
    let row = Math.floor(Math.random() * 9);
    let col = Math.floor(Math.random() * 9);
    while (puzzle[row][col] === 0) {
      row = Math.floor(Math.random() * 9);
      col = Math.floor(Math.random() * 9);
    }
    puzzle[row][col] = 0;
    attempts--;
  }
  return { fullBoard: board, puzzleBoard: puzzle };
};

export default function Sudoku({ onQuit }) {
  const [board, setBoard] = useState(generateEmptyBoard());
  const [initialBoard, setInitialBoard] = useState(generateEmptyBoard());
  const [solution, setSolution] = useState(generateEmptyBoard());
  const [selectedCell, setSelectedCell] = useState(null);
  const [difficulty, setDifficulty] = useState(null);
  const [errors, setErrors] = useState([]);
  const [isWon, setIsWon] = useState(false);

  useEffect(() => {
    if (difficulty) {
      const { fullBoard, puzzleBoard } = createPuzzle(difficulty);
      setSolution(fullBoard);
      setBoard(puzzleBoard.map(row => [...row]));
      setInitialBoard(puzzleBoard.map(row => [...row]));
      setErrors([]);
      setSelectedCell(null);
      setIsWon(false);
    }
  }, [difficulty]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedCell) return;
      if (e.key >= '1' && e.key <= '9') {
        handleNumberInput(parseInt(e.key));
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        handleNumberInput(0);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCell, board]);

  const handleCellClick = (r, c) => {
    if (initialBoard[r][c] !== 0) return;
    setSelectedCell([r, c]);
  };

  const handleNumberInput = (num) => {
    if (!selectedCell) return;
    const [r, c] = selectedCell;
    if (initialBoard[r][c] !== 0) return;

    const newBoard = board.map(row => [...row]);
    newBoard[r][c] = num;
    setBoard(newBoard);

    // Check error
    const newErrors = errors.filter(err => !(err[0] === r && err[1] === c));
    if (num !== 0 && solution[r][c] !== num) {
      newErrors.push([r, c]);
    }
    setErrors(newErrors);

    checkWin(newBoard, newErrors);
  };

  const checkWin = (currBoard, currErrors) => {
    if (currErrors.length > 0) return;
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (currBoard[r][c] === 0) return;
      }
    }
    setIsWon(true);
  };

  if (!difficulty) {
    return (
      <div className="sudoku-container" style={{ width: '100%' }}>
        <div className="quiz-top" style={{ width: '100%' }}>
          <button className="nav-btn" onClick={onQuit}><ArrowLeft size={18} /> BACK</button>
        </div>
        <div className="section-title">Select Difficulty</div>
        <div className="difficulty-grid">
          <div className="diff-card easy" onClick={() => setDifficulty('easy')}>
            <h3>Easy</h3>
            <p className="time-limit">Good for warmups</p>
          </div>
          <div className="diff-card medium" onClick={() => setDifficulty('medium')}>
            <h3>Medium</h3>
            <p className="time-limit">Standard challenge</p>
          </div>
          <div className="diff-card hard" onClick={() => setDifficulty('hard')}>
            <h3>Hard</h3>
            <p className="time-limit">Expert mode</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sudoku-container" style={{ width: '100%' }}>
      <div className="quiz-top" style={{ width: '100%' }}>
        <button className="nav-btn" onClick={() => setDifficulty(null)}>
          <ArrowLeft size={18} /> CHANGE
        </button>
        <div className="meta">
          <button className="btn btn-secondary" onClick={() => setDifficulty(difficulty)} style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            <RefreshCw size={16} /> RESTART
          </button>
        </div>
      </div>

      {isWon ? (
        <div className="hero-banner" style={{ marginTop: '20px' }}>
          <CheckCircle size={64} color="var(--success)" style={{ marginBottom: '20px' }} />
          <h2 className="hero-title"><span>PUZZLE</span> SOLVED!</h2>
          <button className="btn" onClick={() => setDifficulty(null)} style={{ marginTop: '20px' }}>Play Again</button>
        </div>
      ) : (
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="sudoku-board">
            {board.map((row, r) => (
              row.map((cell, c) => {
                const isFixed = initialBoard[r][c] !== 0;
                const isSelected = selectedCell && selectedCell[0] === r && selectedCell[1] === c;
                const isError = errors.some(err => err[0] === r && err[1] === c);
                const isHighlight = selectedCell && !isSelected && 
                  (selectedCell[0] === r || selectedCell[1] === c || 
                  (Math.floor(r/3) === Math.floor(selectedCell[0]/3) && Math.floor(c/3) === Math.floor(selectedCell[1]/3)));
                
                return (
                  <div 
                    key={`${r}-${c}`}
                    className={`sudoku-cell 
                      ${isFixed ? 'fixed' : ''} 
                      ${isSelected ? 'selected' : ''} 
                      ${isError ? 'error' : ''}
                      ${isHighlight ? 'highlight' : ''}
                      ${r === 2 || r === 5 ? 'sudoku-row-3' : ''}
                    `}
                    onClick={() => handleCellClick(r, c)}
                  >
                    {cell !== 0 ? cell : ''}
                  </div>
                );
              })
            ))}
          </div>

          <div className="numpad">
            {[1,2,3,4,5,6,7,8,9,0].map(n => (
              <button key={n} className="num-btn" onClick={() => handleNumberInput(n)}>
                {n === 0 ? 'X' : n}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
