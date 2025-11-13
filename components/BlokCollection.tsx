'use client';

import { useState } from 'react';

interface BlokCollectionProps {
  user: { username: string; coins: number; bloks: any[] };
  setUser: (user: any) => void;
}

const RARITY_COLORS: Record<string, string> = {
  common: 'bg-gray-400',
  uncommon: 'bg-green-500',
  rare: 'bg-blue-500',
  epic: 'bg-purple-500',
  legendary: 'bg-orange-500',
  chroma: 'bg-cyan-500',
  mythic: 'bg-red-500',
};

const RARITY_TEXT_COLORS: Record<string, string> = {
  common: '#9E9E9E',
  uncommon: '#4CAF50',
  rare: '#2196F3',
  epic: '#9C27B0',
  legendary: '#FF9800',
  chroma: '#00BCD4',
  mythic: '#F44336',
};

const RARITY_NAMES = {
  common: 'Common',
  uncommon: 'Uncommon',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
  chroma: 'Chroma',
  mythic: 'Mythic',
};

export default function BlokCollection({ user, setUser }: BlokCollectionProps) {
  const [loading, setLoading] = useState(false);
  const [openedBlok, setOpenedBlok] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);

  const openBox = async () => {
    if (user.coins < 25) {
      alert('Not enough coins! You need 25 coins to open a box.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3001'}/api/open-box`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: user.username }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || 'Failed to open box');
        setLoading(false);
        return;
      }

      setOpenedBlok(data.blok);
      setShowModal(true);
      setUser({ ...user, coins: data.coins, bloks: [...user.bloks, data.blok] });
    } catch (err) {
      alert('Connection error');
    } finally {
      setLoading(false);
    }
  };

  const bloksByRarity = user.bloks.reduce((acc: any, blok: any) => {
    if (!acc[blok.rarity]) acc[blok.rarity] = [];
    acc[blok.rarity].push(blok);
    return acc;
  }, {});

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-white">My Blok Collection</h2>
          <button
            onClick={openBox}
            disabled={loading || user.coins < 25}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-yellow-500 hover:to-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed animate-pulse-glow"
          >
            {loading ? 'Opening...' : '📦 Open Box (25 coins)'}
          </button>
        </div>

        {Object.keys(bloksByRarity).length === 0 ? (
          <div className="text-center py-16">
            <p className="text-white text-xl mb-4">No Bloks yet! Open a box to get started.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(bloksByRarity)
              .sort((a, b) => {
                const order = ['mythic', 'chroma', 'legendary', 'epic', 'rare', 'uncommon', 'common'];
                return order.indexOf(a[0]) - order.indexOf(b[0]);
              })
              .map(([rarity, bloks]: [string, any]) => (
                <div key={rarity} className="bg-white/5 rounded-xl p-6">
                  <h3 className="text-2xl font-bold mb-4" style={{ color: RARITY_TEXT_COLORS[rarity] }}>
                    {RARITY_NAMES[rarity as keyof typeof RARITY_NAMES]} ({bloks.length})
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {bloks.map((blok: any) => (
                      <div
                        key={blok.id}
                        className={`${RARITY_COLORS[blok.rarity as keyof typeof RARITY_COLORS]} rounded-xl p-4 text-center transform hover:scale-110 transition cursor-pointer`}
                      >
                        <div className="text-4xl mb-2">🎴</div>
                        <div className="text-white font-semibold text-sm">{blok.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {showModal && openedBlok && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center animate-float">
            <h3 className="text-2xl font-bold mb-4">You Got a New Blok!</h3>
            <div className={`${RARITY_COLORS[openedBlok.rarity]} rounded-xl p-8 mb-4`}>
              <div className="text-6xl mb-4">🎴</div>
              <div className="text-white font-bold text-xl">{openedBlok.name}</div>
              <div className="text-white/80 mt-2">{RARITY_NAMES[openedBlok.rarity as keyof typeof RARITY_NAMES]}</div>
            </div>
            <button
              onClick={() => setShowModal(false)}
              className="bg-blooket-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blooket-primary/90 transition"
            >
              Awesome!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

