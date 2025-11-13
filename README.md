# TycoonKit

A Blooket-inspired game platform featuring Blok collection, global chat, and 1v1 coin flip matches with live betting!

## Features

- 🎴 **Blok Collection System**: Collect Bloks with 7 different rarities (Common, Uncommon, Rare, Epic, Legendary, Chroma, Mythic)
- 💬 **Global Chat**: Real-time chat with all online users
- 🎲 **1v1 Matches**: Create or join coin flip matches with betting
- 💰 **Live Betting**: Viewers can bet on active matches
- 🏆 **Winner Rewards**: Match winners receive 5% of all viewer bets plus the pot

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, Socket.io
- **Real-time**: WebSocket connections for chat and live match updates

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server (runs both frontend and backend):
```bash
npm run dev:all
```

Or run them separately:

Terminal 1 (Frontend):
```bash
npm run dev
```

Terminal 2 (Backend):
```bash
npm run server
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Playing with Friends on Your Local Network

To let your friends join from their computers on the same network:

1. **Find your local IP address:**
   ```bash
   npm run get-ip
   ```
   Or manually:
   - **Windows**: Open Command Prompt and run `ipconfig`, look for "IPv4 Address"
   - **Mac/Linux**: Run `ifconfig` or `ip addr`, look for your network interface IP

2. **Start the servers:**
   ```bash
   npm run dev:all
   ```
   The server will automatically display your network IP addresses when it starts!

3. **Share your IP address with friends:**
   - They should access: `http://YOUR_IP_ADDRESS:3000`
   - Example: `http://192.168.1.100:3000`

4. **Firewall Configuration:**
   - **Windows**: Allow Node.js through Windows Firewall when prompted, or manually allow ports 3000 and 3001
   - **Mac**: System Preferences → Security & Privacy → Firewall → Allow Node.js
   - **Linux**: Configure firewall to allow ports 3000 and 3001:
     ```bash
     sudo ufw allow 3000
     sudo ufw allow 3001
     ```

5. **Important Notes:**
   - All players must be on the same Wi-Fi/network
   - The server will automatically show your network IP when it starts
   - Make sure both frontend (port 3000) and backend (port 3001) are accessible

### Environment Variables

Create a `.env.local` file in the root directory (optional):

```
NEXT_PUBLIC_SERVER_URL=http://localhost:3001
PORT=3001
CLIENT_URL=http://localhost:3000
HOST=0.0.0.0
```

**For network access**, you can set `CLIENT_URL=*` to allow connections from any origin, or specify your local IP:
```
NEXT_PUBLIC_SERVER_URL=http://YOUR_IP_ADDRESS:3001
CLIENT_URL=http://YOUR_IP_ADDRESS:3000
```

## How to Play

1. **Register/Login**: Create an account or login with existing credentials
2. **Collect Bloks**: Open boxes (25 coins each) to get random Bloks of varying rarities
3. **Chat**: Join the global chat to interact with other players
4. **Create Matches**: Start a 1v1 coin flip match with a bet amount
5. **Join Matches**: Join other players' matches or bet on active matches
6. **Win Rewards**: Winners get coins from the pot plus 5% of all viewer bets!

## Project Structure

```
├── app/                 # Next.js app directory
│   ├── page.tsx        # Main page component
│   ├── layout.tsx      # Root layout
│   └── globals.css     # Global styles
├── components/         # React components
│   ├── Login.tsx       # Authentication
│   ├── Dashboard.tsx   # Main navigation
│   ├── BlokCollection.tsx  # Blok collection UI
│   ├── GlobalChat.tsx  # Chat component
│   └── MatchLobby.tsx  # Match creation and betting
├── server/            # Backend server
│   ├── index.js       # Express + Socket.io server
│   └── data/          # JSON data storage (auto-created)
└── package.json       # Dependencies and scripts
```

## Deployment

Deploy as a dedicated website accessible from anywhere!

**🚀 EASIEST:** See [EASIEST_DEPLOY.md](./EASIEST_DEPLOY.md) - Railway handles EVERYTHING in one place!

**📖 Other Options:**
- [SIMPLE_DEPLOY.md](./SIMPLE_DEPLOY.md) - Vercel + Railway (2 services)
- [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) - Quick setup guide
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Detailed instructions

**Recommended:** Railway (all-in-one) - See EASIEST_DEPLOY.md

## Notes

- User data is stored in JSON files (for development). In production, use a proper database.
- Passwords are stored in plain text (for development). Use bcrypt in production.
- The server stores data in `server/data/` directory
- For production deployment, consider migrating to a database (MongoDB, PostgreSQL, etc.)

## License

MIT

