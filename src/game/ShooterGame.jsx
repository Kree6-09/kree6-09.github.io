import { useEffect, useRef, useState } from 'react'
import { createGame } from './engine.js'
import './shooter.css'

export default function ShooterGame() {
  const canvasRef = useRef(null)
  const gameRef = useRef(null)
  const [phase, setPhase] = useState('start')
  const [hud, setHud] = useState({ score: 0, lives: 3, wave: 1 })
  const [result, setResult] = useState({ score: 0, wave: 1 })
  const [best, setBest] = useState(() => Number(localStorage.getItem('estrado-shooter-best') || 0))

  useEffect(() => {
    const game = createGame(canvasRef.current, {
      onHud: (data) => setHud(data),
      onGameOver: (data) => {
        setResult(data)
        setPhase('gameover')
        setBest((prev) => {
          const next = Math.max(prev, data.score)
          localStorage.setItem('estrado-shooter-best', String(next))
          return next
        })
      },
    })
    gameRef.current = game
    return () => game.destroy()
  }, [])

  function handleStart() {
    setPhase('playing')
    gameRef.current.start()
  }

  return (
    <div className="shooter-root">
      <canvas ref={canvasRef} className="shooter-canvas" />

      {phase === 'playing' && (
        <div className="shooter-hud">
          <span>Puntos: {hud.score}</span>
          <span>Oleada: {hud.wave}</span>
          <span>{'❤️'.repeat(Math.max(0, hud.lives))}</span>
        </div>
      )}

      {phase === 'start' && (
        <div className="shooter-overlay">
          <h1>Astro Defensor</h1>
          <p>Un shooter 2D. Esquiva, dispara y sobrevive tantas oleadas como puedas.</p>
          <p className="shooter-hint">
            Teclado: flechas / WASD para moverte (disparo automático). <br />
            Táctil: arrastra el dedo por la pantalla para mover la nave.
          </p>
          {best > 0 && <p className="shooter-best">Mejor puntaje: {best}</p>}
          <button className="shooter-btn" onClick={handleStart}>
            Jugar
          </button>
        </div>
      )}

      {phase === 'gameover' && (
        <div className="shooter-overlay">
          <h1>Fin del juego</h1>
          <p>Puntaje: {result.score}</p>
          <p>Llegaste a la oleada {result.wave}</p>
          {result.score >= best && result.score > 0 && (
            <p className="shooter-best">¡Nuevo mejor puntaje!</p>
          )}
          <button className="shooter-btn" onClick={handleStart}>
            Jugar de nuevo
          </button>
        </div>
      )}
    </div>
  )
}
