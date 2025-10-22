import React from 'react';
import { Crown, Medal, Trophy, TrendingUp } from 'lucide-react';

const Leaderboard = () => {
  const leaderboardData = [
    { rank: 1, player: 'CryptoAce', score: 125430, nfts: 5, verified: true },
    { rank: 2, player: 'GameMaster', score: 98765, nfts: 4, verified: true },
    { rank: 3, player: 'PixelPro', score: 87654, nfts: 3, verified: true },
    { rank: 4, player: 'VaultHunter', score: 76543, nfts: 3, verified: false },
    { rank: 5, player: 'ReflexKing', score: 65432, nfts: 2, verified: false },
    { rank: 6, player: 'ScoreChaser', score: 54321, nfts: 2, verified: false },
    { rank: 7, player: 'You', score: 12345, nfts: 1, verified: false, isUser: true },
    { rank: 8, player: 'ArcadeNoob', score: 11234, nfts: 1, verified: false },
    { rank: 9, player: 'NewPlayer', score: 10123, nfts: 0, verified: false },
    { rank: 10, player: 'Beginner', score: 9012, nfts: 0, verified: false },
  ];

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-400" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Trophy className="w-5 h-5 text-amber-600" />;
      default:
        return <span className="text-text-muted font-bold">#{rank}</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Global Leaderboard</h2>
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <TrendingUp className="w-4 h-4" />
            <span>Live Rankings</span>
          </div>
        </div>

        <div className="space-y-3">
          {leaderboardData.map((entry) => (
            <div
              key={entry.rank}
              className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                entry.isUser
                  ? 'bg-gradient-vault/10 border-primary shadow-lg'
                  : 'bg-surface-hover border-gray-700 hover:border-gray-600'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center">
                  {getRankIcon(entry.rank)}
                </div>
                
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    entry.rank <= 3 ? 'bg-gradient-vault' : 'bg-gray-700'
                  }`}>
                    {entry.player.charAt(0)}
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold ${
                        entry.isUser ? 'text-primary' : 'text-text'
                      }`}>
                        {entry.player}
                      </span>
                      {entry.verified && (
                        <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                    </div>
                    <div className="text-sm text-text-muted">
                      {entry.nfts} NFTs owned
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="font-bold text-lg">
                  {entry.score.toLocaleString()}
                </div>
                <div className="text-sm text-text-muted">points</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-lg">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-accent" />
            <div>
              <h4 className="font-semibold text-accent">Climb the Ranks!</h4>
              <p className="text-sm text-text-muted">
                Top 100 players get verified badges and exclusive tournament access
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Tournament Leaderboard */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Weekly Tournament</h3>
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gradient-vault rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h4 className="text-xl font-bold mb-2">Lightning Tournament</h4>
          <p className="text-text-muted mb-4">Next tournament starts in 2 days</p>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">0.5 ETH</div>
              <div className="text-sm text-text-muted">1st Place</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">0.3 ETH</div>
              <div className="text-sm text-text-muted">2nd Place</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success">0.2 ETH</div>
              <div className="text-sm text-text-muted">3rd Place</div>
            </div>
          </div>
          <button className="btn-primary">
            Join Tournament (0.01 ETH)
          </button>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;