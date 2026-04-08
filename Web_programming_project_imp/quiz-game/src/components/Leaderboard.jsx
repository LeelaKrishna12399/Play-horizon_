import React, { useEffect, useState } from 'react'
import { Trophy, ArrowLeft, Trash2, Medal } from 'lucide-react'

const Leaderboard = ({ onBack }) => {
  const [scores, setScores] = useState([])

  useEffect(() => {
    const raw = localStorage.getItem('quiz_leaderboard')
    let parsed = raw ? JSON.parse(raw) : []
    parsed.sort((a,b) => b.score - a.score)
    // keep top 100
    setScores(parsed.slice(0, 100))
  }, [])

  return (
    <div className="card leaderboard">
      <h2 className="card-title">
        <Trophy color="#fbbf24" strokeWidth={2.5} />
        Top Players
      </h2>

      {scores.length === 0 ? (
        <div style={{ textAlign: 'center', color: 'var(--muted)', padding: '40px 0' }}>
          <Trophy size={48} opacity={0.2} style={{ marginBottom: '16px' }} />
          <p>No scores yet — play a game to get on the board!</p>
        </div>
      ) : (
        <ul className="leaderboard-list">
          {scores.map((s, idx) => (
            <li key={idx} className={`lb-item rank-${idx + 1}`}>
              <div className="lb-rank">
                {idx < 3 ? <Medal size={24} /> : `#${idx + 1}`}
              </div>
              <div className="lb-player">
                <span className="lb-name">{s.name}</span>
                <span className="lb-diff">{s.difficulty || 'medium'} mode</span>
              </div>
              <div className="lb-score">
                {s.score} <span style={{fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 400}}>pts</span>
              </div>
            </li>
          ))}
        </ul>
      )}
      
      <div className="controls" style={{ marginTop: '24px' }}>
        <button className="btn ghost" onClick={onBack}>
          <ArrowLeft size={16} /> Back
        </button>
        <button className="btn ghost" onClick={() => { localStorage.removeItem('quiz_leaderboard'); setScores([]) }}>
          <Trash2 size={16} color="#f87171" /> Clear
        </button>
      </div>
    </div>
  )
}

export default Leaderboard
