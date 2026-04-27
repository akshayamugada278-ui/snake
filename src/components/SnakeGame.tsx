import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Point, Direction } from "../types";

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = "UP";
const SPEED = 120;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [nextDirection, setNextDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isColliding = currentSnake.some((segment) => segment.x === newFood.x && segment.y === newFood.y);
      if (!isColliding) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setNextDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
          if (direction !== "DOWN") setNextDirection("UP");
          break;
        case "ArrowDown":
          if (direction !== "UP") setNextDirection("DOWN");
          break;
        case "ArrowLeft":
          if (direction !== "RIGHT") setNextDirection("LEFT");
          break;
        case "ArrowRight":
          if (direction !== "LEFT") setNextDirection("RIGHT");
          break;
        case " ":
          if (gameOver) resetGame();
          else setIsPaused((prev) => !prev);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction, gameOver]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = { ...head };

        setDirection(nextDirection);
        switch (nextDirection) {
          case "UP":
            newHead.y -= 1;
            break;
          case "DOWN":
            newHead.y += 1;
            break;
          case "LEFT":
            newHead.x -= 1;
            break;
          case "RIGHT":
            newHead.x += 1;
            break;
        }

        // Walls check
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Self collision check
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Food check
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, SPEED);
    return () => clearInterval(interval);
  }, [food, gameOver, isPaused, nextDirection, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear board
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellSize, 0);
        ctx.lineTo(i * cellSize, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cellSize);
        ctx.lineTo(canvas.width, i * cellSize);
        ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? "#10b981" : "rgba(16, 185, 129, 0.4)";
      ctx.shadowBlur = isHead ? 10 : 0;
      ctx.shadowColor = "#10b981";
      
      const padding = 1;
      ctx.fillRect(
        segment.x * cellSize + padding,
        segment.y * cellSize + padding,
        cellSize - padding * 2,
        cellSize - padding * 2
      );
    });

    // Draw food
    ctx.fillStyle = "#ec4899";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ec4899";
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center">
      <div className="absolute -top-16 left-0 text-left">
          <div className="text-[10px] font-mono text-primary/60 uppercase tracking-widest">Score_Protocol</div>
          <div className="text-4xl font-black font-mono text-primary tracking-tighter emerald-glow-text">
            {score.toString().padStart(5, "0")}
          </div>
      </div>

      <div className="relative overflow-hidden rounded-sm border-2 border-primary/20 bg-bg-card shadow-[0_0_50px_rgba(16,185,129,0.05)]">
        <canvas
          ref={canvasRef}
          width={500}
          height={500}
          className="block h-[350px] w-[350px] sm:h-[500px] sm:w-[500px]"
        />
        
        <AnimatePresence>
          {gameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md"
            >
              <h2 className="mb-2 text-5xl font-black text-accent pink-glow-text italic tracking-tighter">TERMINATED</h2>
              <p className="mb-8 font-mono text-zinc-500 uppercase tracking-[0.3em] text-xs">Final_Data: {score}</p>
              <button
                onClick={resetGame}
                className="border border-primary px-10 py-3 text-xs font-bold uppercase tracking-[0.4em] text-primary hover:bg-primary hover:text-black transition-all"
              >
                Reboot_Session
              </button>
            </motion.div>
          )}

          {isPaused && !gameOver && score === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/50"
            >
              <div className="text-center p-8 border border-white/5 bg-black/40 backdrop-blur-sm">
                <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.5em] text-zinc-400">
                  Input_Required<br/>[WASD] to Move<br/>[Space] to Exec
                </p>
                <button
                  onClick={resetGame}
                  className="border border-primary/50 px-8 py-2 text-[10px] uppercase tracking-[0.3em] text-primary hover:bg-primary/20 transition-all font-bold"
                >
                  Confirm_Start
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid dots visual effect overlay */}
        <div className="pointer-events-none absolute inset-0 grid grid-cols-20 grid-rows-20 p-px opacity-5">
           {Array.from({ length: 400 }).map((_, i) => (
             <div key={i} className="border-r border-b border-primary/30" />
           ))}
        </div>
      </div>

      <div className="mt-8 flex w-full items-end justify-between">
        <div className="flex gap-2">
           <button 
            onClick={() => setIsPaused(p => !p)}
            className="text-[10px] uppercase border border-zinc-800 px-3 py-1 hover:border-zinc-600 transition-colors bg-zinc-900/50"
           >
             {isPaused ? "RESUME" : "PAUSE"}
           </button>
        </div>
        <div className="text-right">
          <div className="text-[9px] font-mono text-zinc-600 uppercase mb-1 tracking-widest">Input_Map</div>
          <div className="flex gap-1 justify-end">
            {["W", "A", "S", "D"].map(key => (
              <div key={key} className="w-5 h-5 border border-zinc-800 rounded-sm text-[9px] flex items-center justify-center text-zinc-500 font-mono">
                {key}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
