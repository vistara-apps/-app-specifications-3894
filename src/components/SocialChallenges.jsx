import React, { useState } from 'react';
import { Users, Sword, Gift, Clock, Send } from 'lucide-react';

const SocialChallenges = () => {
  const [activeTab, setActiveTab] = useState('received');

  const receivedChallenges = [
    {
      id: 1,
      challenger: 'CryptoAce',
      stake: '0.01 ETH',
      expiresIn: '2h 15m',
      message: 'Think you can beat my high score?',
      type: 'score'
    },
    {
      id: 2,
      challenger: 'GameMaster',
      stake: 'Bronze NFT',
      expiresIn: '4h 30m',
      message: 'Loser gives up their NFT!',
      type: 'nft'
    }
  ];

  const sentChallenges = [
    {
      id: 3,
      challenged: 'PixelPro',
      stake: '0.005 ETH',
      status: 'pending',
      message: 'Let\'s see those reflexes!'
    }
  ];

  const completedChallenges = [
    {
      id: 4,
      opponent: 'VaultHunter',
      result: 'won',
      prize: '0.02 ETH',
      date: '2 days ago',
      yourScore: 15430,
      opponentScore: 12750
    },
    {
      id: 5,
      opponent: 'ReflexKing',
      result: 'lost',
      stake: '0.01 ETH',
      date: '1 week ago',
      yourScore: 8920,
      opponentScore: 11200
    }
  ];

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Social Challenges</h2>
          <button className="btn-primary flex items-center gap-2">
            <Send className="w-4 h-4" />
            New Challenge
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1 mb-6 bg-surface-hover rounded-lg p-1">
          {[
            { id: 'received', label: 'Received', icon: Gift },
            { id: 'sent', label: 'Sent', icon: Send },
            { id: 'completed', label: 'History', icon: Clock }
          ].map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-vault text-white'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content based on active tab */}
        {activeTab === 'received' && (
          <div className="space-y-4">
            {receivedChallenges.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-text-muted mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Active Challenges</h3>
                <p className="text-text-muted">Challenge friends to start competing!</p>
              </div>
            ) : (
              receivedChallenges.map((challenge) => (
                <div key={challenge.id} className="bg-surface-hover rounded-lg p-4 border border-gray-700">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-vault rounded-full flex items-center justify-center font-bold">
                        {challenge.challenger.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold">{challenge.challenger}</h4>
                        <p className="text-sm text-text-muted">{challenge.message}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-warning font-bold">{challenge.stake}</div>
                      <div className="text-xs text-text-muted flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {challenge.expiresIn}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 btn-primary text-sm">Accept</button>
                    <button className="flex-1 btn-secondary text-sm">Decline</button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'sent' && (
          <div className="space-y-4">
            {sentChallenges.map((challenge) => (
              <div key={challenge.id} className="bg-surface-hover rounded-lg p-4 border border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center font-bold">
                      {challenge.challenged.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold">{challenge.challenged}</h4>
                      <p className="text-sm text-text-muted">{challenge.message}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-warning font-bold">{challenge.stake}</div>
                    <div className="text-xs text-accent">{challenge.status}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'completed' && (
          <div className="space-y-4">
            {completedChallenges.map((challenge) => (
              <div key={challenge.id} className="bg-surface-hover rounded-lg p-4 border border-gray-700">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center font-bold">
                      {challenge.opponent.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold">{challenge.opponent}</h4>
                      <p className="text-xs text-text-muted">{challenge.date}</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    challenge.result === 'won' 
                      ? 'bg-success/20 text-success' 
                      : 'bg-danger/20 text-danger'
                  }`}>
                    {challenge.result === 'won' ? '🏆 Won' : '💸 Lost'}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-text-muted">Your Score</div>
                    <div className="font-bold">{challenge.yourScore.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-text-muted">Their Score</div>
                    <div className="font-bold">{challenge.opponentScore.toLocaleString()}</div>
                  </div>
                </div>
                
                {challenge.prize && (
                  <div className="mt-2 text-center text-success font-semibold">
                    +{challenge.prize}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Challenge Creation Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Quick Challenge</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button className="p-4 bg-surface-hover rounded-lg border border-gray-700 hover:border-primary transition-colors text-left">
            <div className="flex items-center gap-3 mb-2">
              <Sword className="w-5 h-5 text-primary" />
              <span className="font-semibold">Score Duel</span>
            </div>
            <p className="text-sm text-text-muted">Challenge someone to beat your high score</p>
          </button>
          
          <button className="p-4 bg-surface-hover rounded-lg border border-gray-700 hover:border-warning transition-colors text-left">
            <div className="flex items-center gap-3 mb-2">
              <Gift className="w-5 h-5 text-warning" />
              <span className="font-semibold">NFT Wager</span>
            </div>
            <p className="text-sm text-text-muted">Bet your achievement NFTs</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SocialChallenges;