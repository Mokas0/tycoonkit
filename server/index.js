const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
// CORS configuration - allow all origins in dev, specific origin in production
const corsOrigin = process.env.CLIENT_URL || (process.env.NODE_ENV === 'production' ? false : "*");

const io = socketIo(server, {
  cors: {
    origin: corsOrigin,
    methods: ["GET", "POST"],
    credentials: true
  },
  transports: ['websocket', 'polling']
});

app.use(cors());
app.use(express.json());

// Data storage (in production, use a real database)
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

const usersFile = path.join(dataDir, 'users.json');
const matchesFile = path.join(dataDir, 'matches.json');

function readData(file) {
  try {
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
  } catch (e) {
    console.error('Error reading data:', e);
  }
  return file === usersFile ? {} : [];
}

function writeData(file, data) {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
  } catch (e) {
    console.error('Error writing data:', e);
  }
}

// In-memory storage for active connections
const activeUsers = new Map(); // socketId -> { userId, username }
const activeMatches = new Map(); // matchId -> match data
const chatHistory = [];

// Blok rarities
const RARITIES = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'chroma', 'mythic'];
const RARITY_WEIGHTS = {
  common: 50,
  uncommon: 25,
  rare: 15,
  epic: 6,
  legendary: 3,
  chroma: 0.8,
  mythic: 0.2
};

// Helper functions
function getRandomBlok() {
  const total = Object.values(RARITY_WEIGHTS).reduce((a, b) => a + b, 0);
  let random = Math.random() * total;
  
  for (const [rarity, weight] of Object.entries(RARITY_WEIGHTS)) {
    random -= weight;
    if (random <= 0) {
      return {
        id: Date.now() + Math.random(),
        rarity,
        name: `${rarity.charAt(0).toUpperCase() + rarity.slice(1)} Blok`,
        unlockedAt: new Date().toISOString()
      };
    }
  }
  return getRandomBlok(); // fallback
}

// API Routes
app.post('/api/register', (req, res) => {
  const { username, password } = req.body;
  const users = readData(usersFile);
  
  if (users[username]) {
    return res.status(400).json({ error: 'Username already exists' });
  }
  
  users[username] = {
    username,
    password, // In production, hash this with bcrypt
    coins: 1000,
    bloks: [],
    createdAt: new Date().toISOString()
  };
  
  writeData(usersFile, users);
  res.json({ success: true, user: { username, coins: users[username].coins, bloks: users[username].bloks } });
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const users = readData(usersFile);
  
  if (!users[username] || users[username].password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  const user = users[username];
  res.json({ 
    success: true, 
    user: { 
      username: user.username, 
      coins: user.coins, 
      bloks: user.bloks 
    } 
  });
});

app.get('/api/user/:username', (req, res) => {
  const users = readData(usersFile);
  const user = users[req.params.username];
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json({ 
    username: user.username, 
    coins: user.coins, 
    bloks: user.bloks 
  });
});

app.post('/api/open-box', (req, res) => {
  const { username } = req.body;
  const users = readData(usersFile);
  const user = users[username];
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  if (user.coins < 25) {
    return res.status(400).json({ error: 'Not enough coins' });
  }
  
  user.coins -= 25;
  const newBlok = getRandomBlok();
  user.bloks.push(newBlok);
  
  writeData(usersFile, users);
  res.json({ success: true, blok: newBlok, coins: user.coins });
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('join', ({ username }) => {
    activeUsers.set(socket.id, { userId: username, username });
    socket.emit('chat-history', chatHistory.slice(-50)); // Send last 50 messages
    io.emit('user-count', activeUsers.size);
  });
  
  socket.on('chat-message', (data) => {
    const user = activeUsers.get(socket.id);
    if (!user) return;
    
    const message = {
      id: Date.now(),
      username: user.username,
      message: data.message,
      timestamp: new Date().toISOString()
    };
    
    chatHistory.push(message);
    if (chatHistory.length > 1000) {
      chatHistory.shift();
    }
    
    io.emit('chat-message', message);
  });
  
  socket.on('create-match', ({ username, betAmount }) => {
    const users = readData(usersFile);
    const user = users[username];
    
    if (!user || user.coins < betAmount) {
      socket.emit('match-error', { error: 'Not enough coins' });
      return;
    }
    
    const matchId = `match-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const match = {
      id: matchId,
      player1: username,
      player2: null,
      betAmount,
      bets: {},
      status: 'waiting', // waiting, active, finished
      winner: null,
      coinFlip: null,
      createdAt: new Date().toISOString()
    };
    
    activeMatches.set(matchId, match);
    io.emit('new-match', match);
    socket.emit('match-created', match);
  });
  
  socket.on('join-match', ({ matchId, username }) => {
    const match = activeMatches.get(matchId);
    if (!match || match.status !== 'waiting') {
      socket.emit('match-error', { error: 'Match not available' });
      return;
    }
    
    if (match.player1 === username) {
      socket.emit('match-error', { error: 'Cannot join your own match' });
      return;
    }
    
    const users = readData(usersFile);
    const user = users[username];
    
    if (!user || user.coins < match.betAmount) {
      socket.emit('match-error', { error: 'Not enough coins' });
      return;
    }
    
    match.player2 = username;
    match.status = 'active';
    
    // Deduct coins from both players
    users[match.player1].coins -= match.betAmount;
    users[match.player2].coins -= match.betAmount;
    writeData(usersFile, users);
    
    // Flip coin: true = player1 wins, false = player2 wins
    const coinFlip = Math.random() < 0.5;
    match.coinFlip = coinFlip;
    match.winner = coinFlip ? match.player1 : match.player2;
    match.status = 'finished';
    
    // Calculate winnings
    const totalViewerBets = Object.values(match.bets).reduce((sum, bet) => sum + bet.amount, 0);
    const winnerViewerBets = Object.values(match.bets)
      .filter(bet => bet.player === match.winner)
      .reduce((sum, bet) => sum + bet.amount, 0);
    const loserViewerBets = totalViewerBets - winnerViewerBets;
    
    // Match winner gets: their bet back + opponent's bet + 5% of bettor winnings
    const winnerFee = totalViewerBets * 0.05; // 5% of all viewer bets goes to match winner
    const bettorWinningsPool = totalViewerBets - winnerFee; // 95% goes to winning bettors
    
    // Distribute winnings to bettors who bet on the winner
    // They get their bet back + proportional share of the winnings pool (95% of all bets)
    if (winnerViewerBets > 0 && bettorWinningsPool > 0) {
      Object.entries(match.bets).forEach(([bettor, bet]) => {
        if (bet.player === match.winner) {
          // Each bettor gets their bet back + proportional share of 95% pool
          const share = (bet.amount / winnerViewerBets) * bettorWinningsPool;
          users[bettor].coins += bet.amount + share; // Bet back + winnings
        }
        // Bettors who bet on loser lose their bet (already deducted when placing bet)
      });
    }
    
    // Match winner gets: their bet back + opponent's bet + 5% of bettor winnings
    users[match.winner].coins += match.betAmount * 2; // Both players' bets
    users[match.winner].coins += winnerFee; // 5% of all viewer bets
    
    writeData(usersFile, users);
    
    io.emit('match-update', match);
    activeMatches.delete(matchId);
  });
  
  socket.on('place-bet', ({ matchId, username, betAmount, betOn }) => {
    const match = activeMatches.get(matchId);
    if (!match || match.status !== 'waiting') {
      socket.emit('bet-error', { error: 'Cannot bet on this match' });
      return;
    }
    
    if (match.bets[username]) {
      socket.emit('bet-error', { error: 'Already placed a bet' });
      return;
    }
    
    const users = readData(usersFile);
    const user = users[username];
    
    if (!user || user.coins < betAmount) {
      socket.emit('bet-error', { error: 'Not enough coins' });
      return;
    }
    
    if (betOn !== match.player1 && betOn !== match.player2) {
      socket.emit('bet-error', { error: 'Invalid bet target' });
      return;
    }
    
    user.coins -= betAmount;
    match.bets[username] = {
      player: betOn,
      amount: betAmount
    };
    
    writeData(usersFile, users);
    io.emit('match-update', match);
    socket.emit('bet-success', { matchId, betAmount });
  });
  
  socket.on('get-matches', () => {
    const matches = Array.from(activeMatches.values()).filter(m => m.status === 'waiting');
    socket.emit('matches-list', matches);
  });
  
  socket.on('disconnect', () => {
    activeUsers.delete(socket.id);
    io.emit('user-count', activeUsers.size);
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || '0.0.0.0'; // Bind to all network interfaces

server.listen(PORT, HOST, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Local: http://localhost:${PORT}`);
  
  // Try to get local network IP
  const os = require('os');
  const networkInterfaces = os.networkInterfaces();
  const addresses = [];
  
  for (const interfaceName in networkInterfaces) {
    for (const iface of networkInterfaces[interfaceName]) {
      // Skip internal (loopback) and non-IPv4 addresses
      if (iface.family === 'IPv4' && !iface.internal) {
        addresses.push(iface.address);
      }
    }
  }
  
  if (addresses.length > 0) {
    console.log(`\n🌐 Network Access:`);
    addresses.forEach(ip => {
      console.log(`   http://${ip}:${PORT}`);
    });
    console.log(`\nShare one of these URLs with your friends!`);
  }
});

