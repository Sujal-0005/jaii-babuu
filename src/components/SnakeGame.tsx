import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }];
const INITIAL_DIRECTION = { x: 0, y: -1 }; // Moving up
const BASE_SPEED = 120;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const directionRef = useRef(direction);
  // Prevent direction queue issue (e.g. rapid double turn killing snake before next tick)
  const lastProcessedDirectionRef = useRef(direction);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: {x: number, y: number}[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line
      if (!currentSnake.some(seg => seg.x === newFood.x && seg.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    lastProcessedDirectionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (isGameOver) return;

      switch (e.key) {
        case 'p':
        case ' ':
          setIsPaused(p => !p);
          break;
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (lastProcessedDirectionRef.current.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (lastProcessedDirectionRef.current.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (lastProcessedDirectionRef.current.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (lastProcessedDirectionRef.current.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver]);

  useEffect(() => {
    if (isPaused || isGameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        lastProcessedDirectionRef.current = directionRef.current;
        
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        // Self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Eat food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); 
        }

        return newSnake;
      });
    };

    const currentSpeed = Math.max(50, BASE_SPEED - Math.floor(score / 50) * 10);
    const interval = setInterval(moveSnake, currentSpeed);

    return () => clearInterval(interval);
  }, [isPaused, isGameOver, food, generateFood, score]);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Score Header */}
      <div className="flex items-center justify-between w-full max-w-[400px] px-2 mb-4">
         <div className="text-2xl font-mono neon-text-pink">
           {score.toString().padStart(4, '0')}
         </div>
         <div className="text-[10px] uppercase tracking-[0.2em] opacity-50">
           {isGameOver ? 'System Failure' : isPaused ? 'Standby' : 'Current Score'}
         </div>
      </div>

      {/* Game Board */}
      <div className="glass neon-border rounded-lg overflow-hidden flex items-center justify-center isolate w-full max-w-[420px] aspect-square shrink-0 relative">
           
        {/* Background Grid Lines (Neon Style) */}
        <div className="absolute inset-0 z-0 opacity-30 canvas-grid pointer-events-none" />

        <div className="relative w-full h-full p-2 z-10"
             style={{ 
               display: 'grid', 
               gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
               gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
             }}>
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = snake.some(s => s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div key={i} className="w-full h-full flex items-center justify-center p-[1px]">
                {isBody && (
                  <div className={`w-full h-full rounded-[2px] transition-all duration-75 ${isHead ? 'bg-cyan-300 shadow-[0_0_15px_#67e8f9] z-10' : 'bg-cyan-600 shadow-[0_0_8px_#0891b2] opacity-80'}`} />
                )}
                {isFood && (
                  <div className="w-[12px] h-[12px] rounded-sm bg-pink-500 shadow-[0_0_15px_#ec4899] animate-pulse rotate-45" />
                )}
              </div>
            );
          })}
        </div>

        {/* Overlays */}
        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 bg-[#050505]/70 backdrop-blur-sm flex flex-col items-center justify-center z-20 transition-all duration-300">
            {isGameOver ? (
              <div className="text-center">
                <h2 className="text-5xl font-bold neon-text-pink mb-2 tracking-tight">
                  GAME OVER
                </h2>
                <p className="neon-text-cyan mb-8 font-mono text-lg font-semibold tracking-widest">
                  FINAL SCORE: {score}
                </p>
                <button 
                  onClick={resetGame}
                  className="px-8 py-3 neon-border neon-text-cyan hover:bg-white/5 font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 mx-auto rounded group relative overflow-hidden glass"
                >
                  <RotateCcw size={20} className="group-hover:-rotate-180 transition-transform duration-500" />
                  Initialize
                </button>
              </div>
            ) : (
               <div className="z-20 text-center pointer-events-none">
                 <p className="text-white/20 font-mono uppercase tracking-[0.5em] mb-4">Press SPACE to Play</p>
                 <button 
                    onClick={() => setIsPaused(false)}
                    className="px-8 py-4 neon-border glass font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-3 rounded pointer-events-auto mx-auto hover:bg-white/5"
                  >
                    <Play size={22} className="fill-current text-cyan-400" />
                    <span className="text-white">Start Sequence</span>
                  </button>
               </div>
            )}
          </div>
        )}
      </div>
      
      {/* Instructions */}
      <div className="text-xs text-cyan-400/60 uppercase tracking-widest mt-2 flex items-center gap-4 font-mono">
        <span>Arrows / WASD</span>
        <span className="w-1.5 h-1.5 bg-pink-500 rounded-sm shadow-[0_0_8px_#ec4899] rotate-45"></span>
        <span>Space to Pause</span>
      </div>
    </div>
  );
}
