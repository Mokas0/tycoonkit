'use client';

import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import Login from '@/components/Login';
import Dashboard from '@/components/Dashboard';
import GlobalChat from '@/components/GlobalChat';
import MatchLobby from '@/components/MatchLobby';
import BlokCollection from '@/components/BlokCollection';

interface User {
  username: string;
  coins: number;
  bloks: any[];
}

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [activeTab, setActiveTab] = useState<'collection' | 'chat' | 'matches'>('collection');

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      
      // Connect to socket
      const newSocket = io(process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3001');
      newSocket.on('connect', () => {
        newSocket.emit('join', { username: parsedUser.username });
      });
      setSocket(newSocket);
    }

    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    
    const newSocket = io(process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3001');
    newSocket.on('connect', () => {
      newSocket.emit('join', { username: userData.username });
    });
    setSocket(newSocket);
  };

  const handleLogout = () => {
    if (socket) {
      socket.disconnect();
    }
    setUser(null);
    setSocket(null);
    localStorage.removeItem('user');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blooket-primary via-purple-500 to-pink-500">
      <Dashboard 
        user={user} 
        setUser={setUser}
        onLogout={handleLogout}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      
      <div className="container mx-auto px-4 py-8">
        {activeTab === 'collection' && (
          <BlokCollection user={user} setUser={setUser} />
        )}
        {activeTab === 'chat' && socket && (
          <GlobalChat socket={socket} username={user.username} />
        )}
        {activeTab === 'matches' && socket && (
          <MatchLobby socket={socket} user={user} setUser={setUser} />
        )}
      </div>
    </div>
  );
}

