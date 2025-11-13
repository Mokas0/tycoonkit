'use client';

import { useState, useEffect } from 'react';
import { Socket } from 'socket.io-client';

interface MatchLobbyProps {
  socket: Socket;
  user: { username: string; coins: number; bloks: any[] };
  setUser: (user: any) => void;
}

interface Match {
  id: string;
  player1: string;
  player2: string | null;
  betAmount: number;
  bets: Record<string, { player: string; amount: number }>;
  status: 'waiting' | 'active' | 'finished';
  winner: string | null;
  coinFlip: boolean | null;
  createdAt: string;
}

export default function MatchLobby({ socket, user, setUser }: MatchLobbyProps) {
  const [matches, setMatches] = useState<Match[]>([]);
  const [createBetAmount, setCreateBetAmount] = useState(100);
  const [betAmount, setBetAmount] = useState(50);
  const [selectedMatch, setSelectedMatch] = useState<string | null>(null);
  const [betOn, setBetOn] = useState<string>('');

  useEffect(() => {
    socket.emit('get-matches');

    socket.on('matches-list', (matchesList: Match[]) => {
      setMatches(matchesList);
    });

    socket.on('new-match', (match: Match) => {
      setMatches((prev) => [...prev, match]);
    });

    socket.on('match-update', (match: Match) => {
      setMatches((prev) => {
        if (match.status === 'finished') {
          // Refresh user data after match ends
          fetch(`${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3001'}/api/user/${user.username}`)
            .then((res) => res.json())
            .then((data) => setUser(data));
          return prev.filter((m) => m.id !== match.id);
        }
        return prev.map((m) => (m.id === match.id ? match : m));
      });
    });

    socket.on('match-created', (match: Match) => {
      setMatches((prev) => [...prev, match]);
    });

    socket.on('match-error', (data: { error: string }) => {
      alert(data.error);
    });

    socket.on('bet-success', () => {
      fetch(`${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3001'}/api/user/${user.username}`)
        .then((res) => res.json())
        .then((data) => setUser(data));
      setSelectedMatch(null);
      setBetAmount(50);
      setBetOn('');
    });

    socket.on('bet-error', (data: { error: string }) => {
      alert(data.error);
    });

    return () => {
      socket.off('matches-list');
      socket.off('new-match');
      socket.off('match-update');
      socket.off('match-created');
      socket.off('match-error');
      socket.off('bet-success');
      socket.off('bet-error');
    };
  }, [socket, user.username, setUser]);

  const createMatch = () => {
    if (user.coins < createBetAmount) {
      alert('Not enough coins!');
      return;
    }
    socket.emit('create-match', { username: user.username, betAmount: createBetAmount });
  };

  const joinMatch = (matchId: string) => {
    socket.emit('join-match', { matchId, username: user.username });
  };

  const placeBet = (matchId: string) => {
    if (!betOn) {
      alert('Please select a player to bet on');
      return;
    }
    socket.emit('place-bet', { matchId, username: user.username, betAmount, betOn });
  };

  const totalBets = (match: Match) => {
    return Object.values(match.bets).reduce((sum, bet) => sum + bet.amount, 0);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Create Match Section */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-4">Create 1v1 Match</h2>
        <div className="flex items-center space-x-4">
          <div>
            <label className="block text-white mb-2">Bet Amount</label>
            <input
              type="number"
              value={createBetAmount}
              onChange={(e) => setCreateBetAmount(Number(e.target.value))}
              min={10}
              max={user.coins}
              className="px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-blooket-primary"
            />
          </div>
          <button
            onClick={createMatch}
            disabled={user.coins < createBetAmount}
            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-2 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed mt-6"
          >
            Create Match
          </button>
        </div>
        <p className="text-white/80 text-sm mt-2">
          Winner gets 5% of all viewer bets + the pot!
        </p>
      </div>

      {/* Active Matches */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-4">Active Matches</h2>
        {matches.length === 0 ? (
          <p className="text-white/80 text-center py-8">No active matches. Create one to get started!</p>
        ) : (
          <div className="space-y-4">
            {matches.map((match) => (
              <div
                key={match.id}
                className="bg-white/5 rounded-xl p-6 border border-white/10"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="text-white font-semibold text-lg mb-2">
                      {match.player1} vs {match.player2 || 'Waiting...'}
                    </div>
                    <div className="text-white/80">
                      Bet Amount: <span className="font-bold text-yellow-300">{match.betAmount} coins</span>
                    </div>
                    <div className="text-white/80">
                      Total Viewer Bets: <span className="font-bold text-green-300">{totalBets(match)} coins</span>
                    </div>
                    {match.status === 'finished' && match.winner && (
                      <div className="mt-2 text-green-400 font-bold">
                        Winner: {match.winner} (Coin: {match.coinFlip ? 'Heads' : 'Tails'})
                      </div>
                    )}
                  </div>
                  {match.status === 'waiting' && match.player1 !== user.username && !match.player2 && (
                    <button
                      onClick={() => joinMatch(match.id)}
                      disabled={user.coins < match.betAmount}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition disabled:opacity-50"
                    >
                      Join Match
                    </button>
                  )}
                </div>

                {/* Betting Section */}
                {match.status === 'waiting' && match.player2 && match.player1 !== user.username && match.player2 !== user.username && !match.bets[user.username] && (
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex items-center space-x-4">
                      <div>
                        <label className="block text-white mb-2 text-sm">Bet Amount</label>
                        <input
                          type="number"
                          value={betAmount}
                          onChange={(e) => setBetAmount(Number(e.target.value))}
                          min={1}
                          max={user.coins}
                          className="px-3 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-blooket-primary w-32"
                        />
                      </div>
                      <div>
                        <label className="block text-white mb-2 text-sm">Bet On</label>
                        <select
                          value={betOn}
                          onChange={(e) => setBetOn(e.target.value)}
                          className="px-3 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-blooket-primary"
                        >
                          <option value="">Select player...</option>
                          <option value={match.player1}>{match.player1}</option>
                          <option value={match.player2}>{match.player2}</option>
                        </select>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedMatch(match.id);
                          placeBet(match.id);
                        }}
                        disabled={!betOn || user.coins < betAmount}
                        className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold transition disabled:opacity-50 mt-6"
                      >
                        Place Bet
                      </button>
                    </div>
                  </div>
                )}

                {/* Current Bets Display */}
                {Object.keys(match.bets).length > 0 && (
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="text-white/80 text-sm mb-2">Current Bets:</div>
                    <div className="space-y-1">
                      {Object.entries(match.bets).map(([bettor, bet]) => (
                        <div key={bettor} className="text-white/60 text-sm">
                          {bettor} bet {bet.amount} on {bet.player}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

