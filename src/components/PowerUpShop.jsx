import React from 'react';
import { Shield, Clock, Zap, Save } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PowerUpShop = ({ onPurchase }) => {
  const { createSession } = usePaymentContext();

  const powerUps = [
    {
      id: 'shield',
      name: 'Shield',
      description: 'One mistake forgiveness',
      price: '0.002',
      icon: Shield,
      color: 'text-blue-400'
    },
    {
      id: 'slowmo',
      name: 'Time Slow',
      description: '5s of slow-motion',
      price: '0.003',
      icon: Clock,
      color: 'text-purple-400'
    },
    {
      id: 'boost',
      name: 'Score Boost',
      description: '2x multiplier for 30s',
      price: '0.002',
      icon: Zap,
      color: 'text-yellow-400'
    },
    {
      id: 'checkpoint',
      name: 'Checkpoint Save',
      description: 'Resume from last checkpoint',
      price: '0.005',
      icon: Save,
      color: 'text-green-400'
    }
  ];

  const handlePurchase = async (powerUp) => {
    try {
      await createSession();
      onPurchase(powerUp);
      // Add success notification here
    } catch (error) {
      console.error('Purchase failed:', error);
      // Add error notification here
    }
  };

  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-4">Power-Up Shop</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {powerUps.map((powerUp) => {
          const IconComponent = powerUp.icon;
          return (
            <div
              key={powerUp.id}
              className="bg-surface-hover rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center ${powerUp.color}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{powerUp.name}</h4>
                    <p className="text-sm text-text-muted">{powerUp.description}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="font-bold text-accent">{powerUp.price} ETH</span>
                <button
                  onClick={() => handlePurchase(powerUp)}
                  className="btn-primary text-sm px-4 py-2"
                >
                  Buy Now
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 p-3 bg-accent/10 border border-accent/20 rounded-lg">
        <p className="text-sm text-accent">
          💡 <strong>Pro Tip:</strong> Power-ups can be purchased mid-game when you need them most!
        </p>
      </div>
    </div>
  );
};

export default PowerUpShop;