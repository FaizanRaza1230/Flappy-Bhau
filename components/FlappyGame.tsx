import React, { useCallback, useEffect, useRef, useState } from 'react';
import { 
  BIRD_SIZE, 
  GAME_HEIGHT, 
  GAME_WIDTH, 
  GRAVITY, 
  GROUND_HEIGHT, 
  JUMP_STRENGTH, 
  PIPE_GAP, 
  PIPE_SPAWN_RATE, 
  PIPE_SPEED, 
  PIPE_WIDTH 
} from '../constants';
import { GameState, PipeData } from '../types';
import TurbanBird from './TurbanBird';
import Pillar from './Pillar';
import GameOver from './GameOver';
import { Play } from 'lucide-react';

const FlappyGame: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const birdY = useRef(GAME_HEIGHT / 2);
  const birdVelocity = useRef(0);
  const birdRotation = useRef(0);
  const pipes = useRef<PipeData[]>([]);
  const frameId = useRef<number>(0);
  const frameCount = useRef(0);
  const [tick, setTick] = useState(0); 

  useEffect(() => {
    const stored = localStorage.getItem('flappyBhaiHighScore');
    if (stored) setHighScore(parseInt(stored));
  }, []);

  const startGame = () => {
    birdY.current = GAME_HEIGHT / 2;
    birdVelocity.current = 0;
    birdRotation.current = 0;
    pipes.current = [];
    frameCount.current = 0;
    setScore(0);
    setGameState(GameState.PLAYING);
  };

  const jump = useCallback(() => {
    if (gameState === GameState.PLAYING) {
      birdVelocity.current = JUMP_STRENGTH;
    } else if (gameState === GameState.START) {
      startGame();
    }
  }, [gameState]);

  const gameOver = useCallback(() => {
    setGameState(GameState.GAME_OVER);
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('flappyBhaiHighScore', score.toString());
    }
  }, [score, highScore]);

  useEffect(() => {
    if (gameState !== GameState.PLAYING) {
      cancelAnimationFrame(frameId.current);
      return;
    }

    const loop = () => {
      // 1. Physics: Bird
      birdVelocity.current += GRAVITY;
      birdY.current += birdVelocity.current;
      birdRotation.current = Math.min(Math.max(birdVelocity.current * 3, -25), 90);

      // 2. Physics: Pipes
      frameCount.current++;
      
      if (frameCount.current % PIPE_SPAWN_RATE === 0) {
        const minPipeHeight = 80;
        const maxPipeHeight = GAME_HEIGHT - GROUND_HEIGHT - PIPE_GAP - minPipeHeight;
        const randomHeight = Math.floor(Math.random() * (maxPipeHeight - minPipeHeight + 1)) + minPipeHeight;
        
        pipes.current.push({
          id: Date.now(),
          x: GAME_WIDTH,
          topHeight: randomHeight,
          passed: false
        });
      }

      pipes.current.forEach(pipe => {
        pipe.x -= PIPE_SPEED;
      });
      
      if (pipes.current.length > 0 && pipes.current[0].x < -PIPE_WIDTH) {
        pipes.current.shift();
      }

      // 3. Collision Detection
      const floorY = GAME_HEIGHT - GROUND_HEIGHT;
      
      // Floor/Ceiling
      if (birdY.current + BIRD_SIZE - 5 >= floorY || birdY.current + 5 <= 0) {
        gameOver();
        return;
      }

      // Bird hitbox (Very forgiving - smaller than visual bird)
      const birdHitbox = {
        left: 50 + 10,
        right: 50 + BIRD_SIZE - 10,
        top: birdY.current + 10,
        bottom: birdY.current + BIRD_SIZE - 10
      };

      pipes.current.forEach(pipe => {
        // Horizontal check
        if (birdHitbox.right > pipe.x && birdHitbox.left < pipe.x + PIPE_WIDTH) {
            // Vertical collision check
            // topHeight is the bottom edge of the top pipe
            // (pipe.topHeight + PIPE_GAP) is the top edge of the bottom pipe
            if (birdHitbox.top < pipe.topHeight || birdHitbox.bottom > pipe.topHeight + PIPE_GAP) {
                gameOver();
                return;
            }
        }

        if (!pipe.passed && birdHitbox.left > pipe.x + PIPE_WIDTH) {
            pipe.passed = true;
            setScore(s => s + 1);
        }
      });

      setTick(t => t + 1);
      frameId.current = requestAnimationFrame(loop);
    };

    frameId.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId.current);
  }, [gameState, gameOver]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') jump();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [jump]);

  return (
    <div 
        className="relative overflow-hidden bg-white shadow-2xl select-none"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
        onPointerDown={(e) => {
            e.preventDefault();
            jump();
        }}
    >
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-orange-200 to-yellow-100 z-0" />
        
        {/* Taj Mahal Silhouette */}
        <div 
            className="absolute bottom-20 left-0 right-0 h-64 opacity-30 z-0 pointer-events-none"
            style={{
                backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Taj_Mahal_silhouette.svg/2560px-Taj_Mahal_silhouette.svg.png')",
                backgroundSize: 'cover',
                backgroundPosition: 'center bottom',
                filter: 'sepia(1) hue-rotate(-30deg)'
            }}
        />

        {/* Pipes */}
        <div className="absolute inset-0 z-10">
            {pipes.current.map(pipe => (
                <React.Fragment key={pipe.id}>
                    {/* Top Pipe */}
                    <Pillar height={pipe.topHeight} top={0} x={pipe.x} isTop={true} />
                    {/* Bottom Pipe - Positioned exactly at topHeight + GAP */}
                    <Pillar 
                        height={GAME_HEIGHT - GROUND_HEIGHT - (pipe.topHeight + PIPE_GAP)} 
                        top={pipe.topHeight + PIPE_GAP}
                        x={pipe.x} 
                        isTop={false} 
                    />
                </React.Fragment>
            ))}
        </div>

        {/* Ground */}
        <div 
            className="absolute bottom-0 w-full z-30 bg-amber-800 border-t-4 border-amber-900"
            style={{ height: GROUND_HEIGHT }}
        >
             <div 
                className="w-full h-full opacity-50"
                style={{
                    backgroundImage: "linear-gradient(135deg, #78350f 25%, transparent 25%), linear-gradient(225deg, #78350f 25%, transparent 25%), linear-gradient(45deg, #78350f 25%, transparent 25%), linear-gradient(315deg, #78350f 25%, transparent 25%)",
                    backgroundPosition:  `${-tick * PIPE_SPEED}px 0`,
                    backgroundSize: "20px 20px",
                }}
             />
        </div>

        {/* Bird */}
        <div 
            className="absolute z-20 left-[50px]"
            style={{ top: birdY.current }}
        >
            <TurbanBird rotation={birdRotation.current} />
        </div>

        {/* Score HUD */}
        {gameState === GameState.PLAYING && (
            <div className="absolute top-10 left-0 right-0 z-40 flex justify-center pointer-events-none">
                <span className="text-6xl font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]" style={{ WebkitTextStroke: '2px black' }}>
                    {score}
                </span>
            </div>
        )}

        {/* Screens */}
        {gameState === GameState.START && (
            <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm">
                <div className="bg-white/90 p-8 rounded-3xl shadow-xl text-center border-4 border-orange-500 animate-pulse">
                    <h1 className="text-4xl font-black text-orange-600 mb-2 tracking-tighter">FLAPPY BHAI</h1>
                    <p className="text-gray-600 mb-6 font-medium">Help Bhai reach the wedding!</p>
                    <button 
                        onClick={(e) => { e.stopPropagation(); startGame(); }}
                        className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-full flex items-center gap-2 mx-auto transition-transform hover:scale-105"
                    >
                        <Play fill="currentColor" size={20} />
                        Chalo! (Start)
                    </button>
                    <p className="mt-4 text-xs text-gray-500">Tap, Click or Spacebar to Fly</p>
                </div>
            </div>
        )}

        {gameState === GameState.GAME_OVER && (
            <GameOver score={score} highScore={highScore} onRestart={startGame} />
        )}
    </div>
  );
};

export default FlappyGame;