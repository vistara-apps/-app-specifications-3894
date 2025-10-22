import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const GameCanvas = ({ gameState, onStartGame, onEndGame, onScoreUpdate }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const [gameRunning, setGameRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  
  // Game objects
  const player = useRef({ x: 50, y: 250, width: 20, height: 20 });
  const obstacles = useRef([]);
  const powerUps = useRef([]);
  const particles = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = 800;
    canvas.height = 500;
    
    // Initialize game
    resetGame();
  }, []);

  const resetGame = () => {
    setScore(0);
    setLives(3);
    setGameRunning(false);
    player.current = { x: 50, y: 250, width: 20, height: 20 };
    obstacles.current = [];
    powerUps.current = [];
    particles.current = [];
  };

  const startGameLoop = () => {
    if (gameRunning) return;
    
    setGameRunning(true);
    onStartGame();
    
    const gameLoop = () => {
      if (!gameRunning) return;
      
      updateGame();
      drawGame();
      animationRef.current = requestAnimationFrame(gameLoop);
    };
    
    gameLoop();
  };

  const stopGame = () => {
    setGameRunning(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    onEndGame();
    onScoreUpdate(score);
  };

  const updateGame = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Spawn obstacles
    if (Math.random() < 0.02) {
      obstacles.current.push({
        x: canvas.width,
        y: Math.random() * (canvas.height - 60),
        width: 20,
        height: 60,
        speed: 3 + score / 100
      });
    }

    // Spawn power-ups
    if (Math.random() < 0.005) {
      powerUps.current.push({
        x: canvas.width,
        y: Math.random() * (canvas.height - 30),
        width: 30,
        height: 30,
        speed: 2,
        type: 'shield'
      });
    }

    // Update obstacles
    obstacles.current = obstacles.current.filter(obstacle => {
      obstacle.x -= obstacle.speed;
      return obstacle.x + obstacle.width > 0;
    });

    // Update power-ups
    powerUps.current = powerUps.current.filter(powerUp => {
      powerUp.x -= powerUp.speed;
      return powerUp.x + powerUp.width > 0;
    });

    // Check collisions with obstacles
    obstacles.current.forEach((obstacle, index) => {
      if (isColliding(player.current, obstacle)) {
        setLives(prev => {
          const newLives = prev - 1;
          if (newLives <= 0) {
            stopGame();
          }
          return newLives;
        });
        obstacles.current.splice(index, 1);
        createExplosion(obstacle.x, obstacle.y);
      }
    });

    // Check collisions with power-ups
    powerUps.current.forEach((powerUp, index) => {
      if (isColliding(player.current, powerUp)) {
        setScore(prev => prev + 50);
        powerUps.current.splice(index, 1);
        createCollectEffect(powerUp.x, powerUp.y);
      }
    });

    // Update score
    setScore(prev => prev + 1);

    // Update particles
    particles.current = particles.current.filter(particle => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.life--;
      return particle.life > 0;
    });
  };

  const isColliding = (rect1, rect2) => {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
  };

  const createExplosion = (x, y) => {
    for (let i = 0; i < 8; i++) {
      particles.current.push({
        x, y,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        life: 30,
        color: '#ff4444'
      });
    }
  };

  const createCollectEffect = (x, y) => {
    for (let i = 0; i < 5; i++) {
      particles.current.push({
        x, y,
        vx: (Math.random() - 0.5) * 5,
        vy: (Math.random() - 0.5) * 5,
        life: 20,
        color: '#44ff44'
      });
    }
  };

  const drawGame = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas with gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#0a0a0f');
    gradient.addColorStop(1, '#1a1a2e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw player
    ctx.fillStyle = '#00d4ff';
    ctx.shadowColor = '#00d4ff';
    ctx.shadowBlur = 10;
    ctx.fillRect(player.current.x, player.current.y, player.current.width, player.current.height);
    ctx.shadowBlur = 0;

    // Draw obstacles
    ctx.fillStyle = '#ff4444';
    ctx.shadowColor = '#ff4444';
    ctx.shadowBlur = 5;
    obstacles.current.forEach(obstacle => {
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    });
    ctx.shadowBlur = 0;

    // Draw power-ups
    ctx.fillStyle = '#44ff44';
    ctx.shadowColor = '#44ff44';
    ctx.shadowBlur = 8;
    powerUps.current.forEach(powerUp => {
      ctx.fillRect(powerUp.x, powerUp.y, powerUp.width, powerUp.height);
    });
    ctx.shadowBlur = 0;

    // Draw particles
    particles.current.forEach(particle => {
      ctx.fillStyle = particle.color;
      ctx.globalAlpha = particle.life / 30;
      ctx.fillRect(particle.x, particle.y, 3, 3);
    });
    ctx.globalAlpha = 1;

    // Draw UI overlay
    ctx.fillStyle = '#ffffff';
    ctx.font = '20px Inter';
    ctx.fillText(`Score: ${score}`, 20, 30);
    ctx.fillText(`Lives: ${lives}`, 20, 60);
  };

  const handleMouseMove = (e) => {
    if (!gameRunning) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const y = e.clientY - rect.top;
    
    player.current.y = Math.max(0, Math.min(canvas.height - player.current.height, y - player.current.height / 2));
  };

  const handleTouchMove = (e) => {
    e.preventDefault();
    if (!gameRunning) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    const y = touch.clientY - rect.top;
    
    player.current.y = Math.max(0, Math.min(canvas.height - player.current.height, y - player.current.height / 2));
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Reflex Rush</h2>
        <div className="flex gap-2">
          {!gameRunning ? (
            <button
              onClick={startGameLoop}
              className="btn-primary flex items-center gap-2"
            >
              <Play className="w-4 h-4" />
              Play
            </button>
          ) : (
            <button
              onClick={stopGame}
              className="btn-secondary flex items-center gap-2"
            >
              <Pause className="w-4 h-4" />
              Pause
            </button>
          )}
          <button
            onClick={resetGame}
            className="btn-secondary flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          className="game-canvas w-full max-w-4xl mx-auto cursor-crosshair"
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          style={{ aspectRatio: '16/10' }}
        />
        
        {!gameRunning && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm rounded-xl">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2">Ready to Play?</h3>
              <p className="text-text-muted mb-4">Move your mouse/finger to control the cyan square</p>
              <button
                onClick={startGameLoop}
                className="btn-primary text-lg px-8 py-3"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Game
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
        <div className="bg-surface-hover rounded-lg p-3 text-center">
          <div className="text-accent font-bold text-lg">{score}</div>
          <div className="text-text-muted">Current Score</div>
        </div>
        <div className="bg-surface-hover rounded-lg p-3 text-center">
          <div className="text-warning font-bold text-lg">{lives}</div>
          <div className="text-text-muted">Lives</div>
        </div>
        <div className="bg-surface-hover rounded-lg p-3 text-center">
          <div className="text-success font-bold text-lg">{Math.floor(score / 100)}</div>
          <div className="text-text-muted">Level</div>
        </div>
        <div className="bg-surface-hover rounded-lg p-3 text-center">
          <div className="text-primary font-bold text-lg">{score * 2}</div>
          <div className="text-text-muted">Combo</div>
        </div>
      </div>
    </div>
  );
};

export default GameCanvas;