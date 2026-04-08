import React, { useState, useEffect, useRef } from 'react'
import questionsData from '../data/questions'
import { Clock, Star, XCircle, CheckCircle } from 'lucide-react'

const difficultyConfig = {
  easy: { timePer: 20, points: 10 },
  medium: { timePer: 12, points: 20 },
  hard: { timePer: 8, points: 30 }
}

const Quiz = ({ difficulty='medium', onQuit, onFinished }) => {
  const [questions, setQuestions] = useState([])
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [name, setName] = useState('')
  const timerRef = useRef(null)

  useEffect(() => {
    const pool = questionsData.filter(q => q.difficulty === difficulty)
    const picked = shuffle(pool).slice(0,10)
    setQuestions(picked)
    setIndex(0)
    setScore(0)
    setSelected(null)
    setTimeLeft(difficultyConfig[difficulty].timePer)
  }, [difficulty])

  useEffect(() => {
    if(!questions.length) return
    clearInterval(timerRef.current)
    setTimeLeft(difficultyConfig[difficulty].timePer)
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if(t <= 1){
          clearInterval(timerRef.current)
          handleNext()
          return 0
        }
        return t-1
      })
    }, 1000)

    return () => clearInterval(timerRef.current)
  }, [questions, index])

  function shuffle(arr){
    return arr.slice().sort(() => Math.random()-0.5)
  }

  function handleAnswer(choice){
    if(selected !== null) return
    setSelected(choice)
    const q = questions[index]
    if(choice === q.correct){
      setScore(s => s + difficultyConfig[difficulty].points)
    }
    setTimeout(handleNext, 800)
  }

  function handleNext(){
    setSelected(null)
    if(index +1 >= questions.length){
      saveScore()
      onFinished()
      return
    }
    setIndex(i => i+1)
  }

  function saveScore(){
    const board = JSON.parse(localStorage.getItem('quiz_leaderboard')||'[]')
    const entry = { name: name || 'Anonymous Player', score, difficulty, date: new Date().toISOString() }
    board.push(entry)
    localStorage.setItem('quiz_leaderboard', JSON.stringify(board))
  }

  if(!questions.length) return <div className="card">Loading questions...</div>

  const q = questions[index]
  const isDanger = timeLeft <= 5

  return (
    <div className="card quiz" key={`q-${index}`}>
      <div className="quiz-top">
        <div className="meta">
          <Star size={16} color="#fbbf24" fill="#fbbf24" />
          Question {index+1}/{questions.length}
        </div>
        <div className={`timer ${isDanger ? 'danger' : ''}`}>
          <Clock size={16} />
          {timeLeft}s
        </div>
      </div>

      <h3 className="question">{q.question}</h3>

      <div className="choices">
        {q.choices.map((c, i) => {
          let statusClass = ''
          let Icon = null
          if(selected === i){
            if(i === q.correct) {
               statusClass = 'correct'
               Icon = <CheckCircle size={18} />
            } else {
               statusClass = 'wrong'
               Icon = <XCircle size={18} />
            }
          } else if(selected !== null && i === q.correct) {
            statusClass = 'correct' // reveal correct answer
            Icon = <CheckCircle size={18} />
          }

          return (
            <button key={i} disabled={selected !== null} className={`choice ${statusClass}`} onClick={() => handleAnswer(i)}>
              <span>{c}</span>
              {Icon && <span>{Icon}</span>}
            </button>
          )
        })}
      </div>

      <div className="quiz-footer">
        <div className="score">
          Score: {score}
        </div>
        <div className="controls">
          <input placeholder="Enter name to save score..." value={name} onChange={e=>setName(e.target.value)} maxLength={20} />
          <button className="btn ghost" onClick={() => { clearInterval(timerRef.current); onQuit() }}>
            Quit
          </button>
        </div>
      </div>
    </div>
  )
}

export default Quiz
