'use client';

import { useState, useEffect, useRef } from 'react';
import { Socket } from 'socket.io-client';

interface GlobalChatProps {
  socket: Socket;
  username: string;
}

interface Message {
  id: number;
  username: string;
  message: string;
  timestamp: string;
}

export default function GlobalChat({ socket, username }: GlobalChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [userCount, setUserCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    socket.on('chat-history', (history: Message[]) => {
      setMessages(history);
    });

    socket.on('chat-message', (message: Message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on('user-count', (count: number) => {
      setUserCount(count);
    });

    return () => {
      socket.off('chat-history');
      socket.off('chat-message');
      socket.off('user-count');
    };
  }, [socket]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      socket.emit('chat-message', { message: newMessage.trim() });
      setNewMessage('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-white/20 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">Global Chat</h2>
          <div className="text-white/80">
            {userCount} {userCount === 1 ? 'user' : 'users'} online
          </div>
        </div>

        <div className="h-96 overflow-y-auto p-4 space-y-2 bg-black/20">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-3 rounded-lg ${
                msg.username === username
                  ? 'bg-blooket-primary/30 ml-auto max-w-[80%]'
                  : 'bg-white/10 max-w-[80%]'
              }`}
            >
              <div className="flex items-center space-x-2 mb-1">
                <span className="font-bold text-white">{msg.username}</span>
                <span className="text-white/60 text-xs">
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p className="text-white">{msg.message}</p>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={sendMessage} className="p-4 bg-white/10">
          <div className="flex space-x-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blooket-primary"
              maxLength={200}
            />
            <button
              type="submit"
              className="bg-blooket-primary hover:bg-blooket-primary/90 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

