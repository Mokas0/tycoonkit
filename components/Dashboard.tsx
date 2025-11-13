'use client';

interface DashboardProps {
  user: { username: string; coins: number; bloks: any[] };
  setUser: (user: any) => void;
  onLogout: () => void;
  activeTab: 'collection' | 'chat' | 'matches';
  setActiveTab: (tab: 'collection' | 'chat' | 'matches') => void;
}

export default function Dashboard({ user, onLogout, activeTab, setActiveTab }: DashboardProps) {
  return (
    <div className="bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <h1 className="text-3xl font-bold text-white">TycoonKit</h1>
            <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
              <span className="text-yellow-300 font-bold">💰</span>
              <span className="text-white font-semibold">{user.coins.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
              <span className="text-blue-300 font-bold">📦</span>
              <span className="text-white font-semibold">{user.bloks.length} Bloks</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-white font-medium">@{user.username}</span>
            <button
              onClick={onLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="mt-4 flex space-x-4">
          <button
            onClick={() => setActiveTab('collection')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              activeTab === 'collection'
                ? 'bg-white text-blooket-primary'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            📚 Collection
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              activeTab === 'chat'
                ? 'bg-white text-blooket-primary'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            💬 Global Chat
          </button>
          <button
            onClick={() => setActiveTab('matches')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              activeTab === 'matches'
                ? 'bg-white text-blooket-primary'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            🎲 1v1 Matches
          </button>
        </div>
      </div>
    </div>
  );
}

