import { useGameStore } from '../../store/gameStore'

export const UIOverlay = () => {
  const { wetness, status, startGame, maxWetness, resetGame } = useGameStore()

  return (
    <div className="ui-container">
      {/* HUD */}
      {status === 'playing' && (
        <div style={{ position: 'absolute', top: 20, left: 20, color: 'white' }}>
          <h2>Wetness: {Math.floor(wetness)}%</h2>
          <div style={{ width: '200px', height: '20px', background: '#333', border: '2px solid white' }}>
            <div
              style={{
                width: `${(wetness / maxWetness) * 100}%`,
                height: '100%',
                background: wetness > 80 ? 'red' : 'aqua',
                transition: 'width 0.2s'
              }}
            />
          </div>
        </div>
      )}

      {/* Start Screen */}
      {status === 'idle' && (
        <div className="center-screen">
          <h1>Cat Umbrella Run</h1>
          <p>Protect the cat from the rain!</p>
          <button onClick={startGame}>Start Game</button>
        </div>
      )}

      {/* Game Over */}
      {status === 'game-over' && (
        <div className="center-screen">
          <h1>Game Over</h1>
          <p>The cat got too wet!</p>
          <button onClick={resetGame}>Try Again</button>
        </div>
      )}

      {/* Win Screen */}
      {status === 'won' && (
        <div className="center-screen">
          <h1>You Win!</h1>
          <p>The cat is safe!</p>
          <button onClick={resetGame}>Play Again</button>
        </div>
      )}

      <style>{`
        .center-screen {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          background: rgba(0,0,0,0.8);
          padding: 40px;
          border-radius: 10px;
          color: white;
        }
        button {
          font-size: 1.5rem;
          padding: 10px 20px;
          margin-top: 20px;
          cursor: pointer;
        }
      `}</style>
    </div>
  )
}
