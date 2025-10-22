import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Trophy, Zap, Users } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-surface/80 backdrop-blur-lg border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-6xl">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-vault rounded-xl flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-vault bg-clip-text text-transparent">
              ArcadeVault
            </h1>
            <p className="text-xs text-text-muted">Play. Earn. Prove.</p>
          </div>
        </div>

        {/* Live Stats */}
        <div className="hidden sm:flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-warning" />
            <span className="text-text-muted">Rank:</span>
            <span className="font-semibold">#1,337</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-accent" />
            <span className="text-text-muted">Online:</span>
            <span className="font-semibold">2,451</span>
          </div>
        </div>

        {/* Wallet Connection */}
        <ConnectButton />
      </div>
    </header>
  );
};

export default Header;