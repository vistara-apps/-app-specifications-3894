import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Header from './components/Header';
import GameCanvas from './components/GameCanvas';
import GameStats from './components/GameStats';
import PowerUpShop from './components/PowerUpShop';
import NFTAchievements from './components/NFTAchievements';
import Leaderboard from './components/Leaderboard';
import TournamentBanner from './components/TournamentBanner';
import SocialChallenges from './components/SocialChallenges';
import { useGameState } from './hooks/useGameState';

function App() {
  const [activeTab, setActiveTab] = useState('game');
  const {
    gameState,
    startGame,
    endGame,
    updateScore,
    purchasePowerUp,
    achievements,
    stats
  } = useGameState();

  return (
    <div className="min-h-screen bg-bg text-text">
      <Header />
      
      <main className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Tournament Banner */}
        <TournamentBanner />
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 bg-surface rounded-xl p-1">
          {[
            { id: 'game', label: 'Play', icon: '🎮' },
            { id: 'achievements', label: 'NFTs', icon: '🏆' },
            { id: 'leaderboard', label: 'Ranks', icon: '📊' },
            { id: 'challenges', label: 'Social', icon: '⚔️' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gradient-vault text-white shadow-lg'
                  : 'text-text-muted hover:text-text hover:bg-surface-hover'
              }`}
            >
              <span className="mr-2 text-lg">{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Primary Content */}
          <div className="lg:col-span-2">
            {activeTab === 'game' && (
              <div className="space-y-6">
                <GameCanvas
                  gameState={gameState}
                  onStartGame={startGame}
                  onEndGame={endGame}
                  onScoreUpdate={updateScore}
                />
                <PowerUpShop onPurchase={purchasePowerUp} />
              </div>
            )}
            
            {activeTab === 'achievements' && (
              <NFTAchievements achievements={achievements} stats={stats} />
            )}
            
            {activeTab === 'leaderboard' && (
              <Leaderboard />
            )}
            
            {activeTab === 'challenges' && (
              <SocialChallenges />
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <GameStats stats={stats} />
            
            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full btn-primary text-sm">
                  🚀 Join Tournament
                </button>
                <button className="w-full btn-secondary text-sm">
                  👥 Challenge Friend
                </button>
                <button className="w-full btn-secondary text-sm">
                  🎁 Claim Daily Reward
                </button>
              </div>
            </div>

            {/* Player Level */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-2">Player Level</h3>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-vault rounded-full flex items-center justify-center font-bold text-lg">
                  {Math.floor(stats.totalScore / 1000) + 1}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm text-text-muted mb-1">
                    <span>Level {Math.floor(stats.totalScore / 1000) + 1}</span>
                    <span>{stats.totalScore % 1000}/1000 XP</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-vault h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(stats.totalScore % 1000) / 10}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;