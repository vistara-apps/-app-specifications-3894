import { useState, useCallback } from 'react';

export const useGameState = () => {
  const [gameState, setGameState] = useState({
    isPlaying: false,
    isPaused: false,
    score: 0,
    lives: 3,
    level: 1,
    powerUps: []
  });

  const [stats, setStats] = useState({
    highScore: 8750,
    totalScore: 42350,
    gamesPlayed: 127,
    bestStreak: 15,
    nftsOwned: 2,
    skillRating: 742
  });

  const [achievements] = useState([
    { id: 'bronze', tier: 'Bronze', unlocked: true, mintedAt: '2024-01-15' },
    { id: 'silver', tier: 'Silver', unlocked: true, mintedAt: '2024-02-20' },
    { id: 'gold', tier: 'Gold', unlocked: false },
    { id: 'platinum', tier: 'Platinum', unlocked: false },
    { id: 'diamond', tier: 'Diamond', unlocked: false }
  ]);

  const startGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isPlaying: true,
      isPaused: false,
      score: 0,
      lives: 3,
      level: 1
    }));
  }, []);

  const endGame = useCallback(() => {
    setGameState(prev => {
      const finalScore = prev.score;
      
      // Update stats
      setStats(prevStats => ({
        ...prevStats,
        highScore: Math.max(prevStats.highScore, finalScore),
        totalScore: prevStats.totalScore + finalScore,
        gamesPlayed: prevStats.gamesPlayed + 1,
        skillRating: Math.min(1000, prevStats.skillRating + Math.floor(finalScore / 100))
      }));

      return {
        ...prev,
        isPlaying: false,
        isPaused: false
      };
    });
  }, []);

  const updateScore = useCallback((newScore) => {
    setGameState(prev => ({
      ...prev,
      score: newScore,
      level: Math.floor(newScore / 1000) + 1
    }));
  }, []);

  const purchasePowerUp = useCallback((powerUp) => {
    setGameState(prev => ({
      ...prev,
      powerUps: [...prev.powerUps, powerUp]
    }));
  }, []);

  return {
    gameState,
    setGameState,
    stats,
    achievements,
    startGame,
    endGame,
    updateScore,
    purchasePowerUp
  };
};