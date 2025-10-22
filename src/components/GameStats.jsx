import React from 'react';
import { TrendingUp, Target, Clock, Award } from 'lucide-react';

const GameStats = ({ stats }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Your Stats</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-success/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <span className="text-sm">High Score</span>
          </div>
          <span className="font-bold text-lg">{stats.highScore.toLocaleString()}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
              <Target className="w-4 h-4 text-primary" />
            </div>
            <span className="text-sm">Games Played</span>
          </div>
          <span className="font-bold">{stats.gamesPlayed}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 text-accent" />
            </div>
            <span className="text-sm">Best Streak</span>
          </div>
          <span className="font-bold">{stats.bestStreak}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-warning/20 rounded-lg flex items-center justify-center">
              <Award className="w-4 h-4 text-warning" />
            </div>
            <span className="text-sm">NFTs Owned</span>
          </div>
          <span className="font-bold">{stats.nftsOwned}</span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-700">
        <div className="text-center">
          <div className="text-2xl font-bold bg-gradient-vault bg-clip-text text-transparent">
            {stats.skillRating}
          </div>
          <div className="text-sm text-text-muted">Skill Rating</div>
          <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-vault h-2 rounded-full transition-all duration-500"
              style={{ width: `${(stats.skillRating / 1000) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameStats;