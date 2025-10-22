import React from 'react';
import { Trophy, Clock, Users, Zap } from 'lucide-react';

const TournamentBanner = () => {
  const tournament = {
    name: 'Lightning Tournament',
    status: 'upcoming', // upcoming, live, ended
    startTime: '2 days',
    prizePool: '2.5 ETH',
    participants: 847,
    entryFee: '0.01 ETH'
  };

  return (
    <div className="mb-6 relative overflow-hidden">
      <div className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-pulse-slow rounded-xl p-1">
        <div className="bg-surface rounded-lg p-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-vault rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-1">{tournament.name}</h3>
                <div className="flex items-center gap-4 text-sm text-text-muted">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>Starts in {tournament.startTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{tournament.participants} joined</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">{tournament.prizePool}</div>
                <div className="text-sm text-text-muted">Prize Pool</div>
              </div>
              
              <button className="btn-primary flex items-center gap-2 whitespace-nowrap">
                <Zap className="w-4 h-4" />
                Join ({tournament.entryFee})
              </button>
            </div>
          </div>

          {/* Tournament Progress Bar */}
          <div className="mt-4 pt-4 border-t border-gray-700">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-text-muted">Tournament Progress</span>
              <span className="text-accent">847/1000 players</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-vault h-2 rounded-full transition-all duration-500"
                style={{ width: '84.7%' }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Badge */}
      <div className="absolute top-2 right-2">
        <div className="bg-warning text-black px-3 py-1 rounded-full text-sm font-bold">
          UPCOMING
        </div>
      </div>
    </div>
  );
};

export default TournamentBanner;