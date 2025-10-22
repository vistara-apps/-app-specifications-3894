import React from 'react';
import { Star, Trophy, Medal, Crown, Gem } from 'lucide-react';

const NFTAchievements = ({ achievements, stats }) => {
  const nftTiers = [
    {
      tier: 'Bronze',
      threshold: 1000,
      icon: Medal,
      gradient: 'from-amber-600 to-amber-800',
      unlocked: stats.totalScore >= 1000
    },
    {
      tier: 'Silver',
      threshold: 10000,
      icon: Star,
      gradient: 'from-gray-400 to-gray-600',
      unlocked: stats.totalScore >= 10000
    },
    {
      tier: 'Gold',
      threshold: 50000,
      icon: Trophy,
      gradient: 'from-yellow-400 to-yellow-600',
      unlocked: stats.totalScore >= 50000
    },
    {
      tier: 'Platinum',
      threshold: 100000,
      icon: Crown,
      gradient: 'from-cyan-400 to-cyan-600',
      unlocked: stats.totalScore >= 100000
    },
    {
      tier: 'Diamond',
      threshold: 500000,
      icon: Gem,
      gradient: 'from-pink-400 to-purple-600',
      unlocked: stats.totalScore >= 500000
    }
  ];

  const handleMint = async (tier) => {
    // Implement NFT minting logic
    console.log(`Minting ${tier.tier} NFT...`);
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="text-2xl font-bold mb-6">Achievement NFTs</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {nftTiers.map((tier) => {
            const IconComponent = tier.icon;
            const progress = Math.min((stats.totalScore / tier.threshold) * 100, 100);
            
            return (
              <div
                key={tier.tier}
                className={`relative overflow-hidden rounded-xl p-1 ${
                  tier.unlocked ? 'nft-card animate-glow' : 'bg-gray-800'
                }`}
              >
                <div className="bg-surface rounded-lg p-6 h-full">
                  <div className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${
                      tier.unlocked ? tier.gradient : 'from-gray-600 to-gray-800'
                    } flex items-center justify-center`}>
                      <IconComponent className={`w-8 h-8 ${
                        tier.unlocked ? 'text-white' : 'text-gray-400'
                      }`} />
                    </div>
                    
                    <h3 className="text-lg font-bold mb-2">{tier.tier} NFT</h3>
                    <p className="text-sm text-text-muted mb-4">
                      Reach {tier.threshold.toLocaleString()} points
                    </p>
                    
                    {tier.unlocked ? (
                      <button
                        onClick={() => handleMint(tier)}
                        className="w-full btn-primary text-sm"
                      >
                        Mint NFT
                      </button>
                    ) : (
                      <div className="space-y-2">
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gradient-vault h-2 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-text-muted">
                          {stats.totalScore.toLocaleString()} / {tier.threshold.toLocaleString()}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Stats Display */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Live Achievement Stats</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-surface-hover rounded-lg">
            <div className="text-2xl font-bold text-accent">{stats.totalScore.toLocaleString()}</div>
            <div className="text-sm text-text-muted">Total Score</div>
          </div>
          <div className="text-center p-4 bg-surface-hover rounded-lg">
            <div className="text-2xl font-bold text-success">{stats.gamesPlayed}</div>
            <div className="text-sm text-text-muted">Games Played</div>
          </div>
          <div className="text-center p-4 bg-surface-hover rounded-lg">
            <div className="text-2xl font-bold text-warning">{stats.bestStreak}</div>
            <div className="text-sm text-text-muted">Best Streak</div>
          </div>
          <div className="text-center p-4 bg-surface-hover rounded-lg">
            <div className="text-2xl font-bold text-primary">{stats.nftsOwned}</div>
            <div className="text-sm text-text-muted">NFTs Owned</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NFTAchievements;