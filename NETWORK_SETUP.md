# Network Setup Guide

## Quick Start for Playing with Friends

### Step 1: Find Your IP Address

Run this command:
```bash
npm run get-ip
```

Or find it manually:
- **Windows**: Open Command Prompt → `ipconfig` → Look for "IPv4 Address"
- **Mac/Linux**: Open Terminal → `ifconfig` or `ip addr` → Look for your network IP

### Step 2: Start the Servers

```bash
npm run dev:all
```

When the server starts, it will automatically show your network IP addresses in the console!

### Step 3: Configure Firewall (One-time setup)

**Windows:**
- When Windows Firewall prompts you, click "Allow access"
- Or manually: Windows Security → Firewall → Allow an app → Add Node.js

**Mac:**
- System Preferences → Security & Privacy → Firewall → Click lock to make changes
- Click "Firewall Options" → Add Node.js → Allow incoming connections

**Linux:**
```bash
sudo ufw allow 3000
sudo ufw allow 3001
```

### Step 4: Share with Friends

Tell your friends to open this URL in their browser:
```
http://YOUR_IP_ADDRESS:3000
```

Example: `http://192.168.1.100:3000`

### Step 5: Configure for Network Access (Optional)

If you want to set a specific IP, create a `.env.local` file:

```env
NEXT_PUBLIC_SERVER_URL=http://YOUR_IP_ADDRESS:3001
CLIENT_URL=*
HOST=0.0.0.0
PORT=3001
```

Replace `YOUR_IP_ADDRESS` with your actual IP (e.g., `192.168.1.100`).

## Troubleshooting

**Friends can't connect:**
1. Make sure you're all on the same Wi-Fi network
2. Check that Windows Firewall isn't blocking Node.js
3. Verify both servers are running (frontend on port 3000, backend on port 3001)
4. Try accessing `http://YOUR_IP:3000` from your own computer (not localhost)

**Connection refused errors:**
- Make sure the server is bound to `0.0.0.0` (it is by default now)
- Check that ports 3000 and 3001 aren't being used by other programs

**CORS errors:**
- The server is configured to allow all origins (`*`) for local network access
- If you still see CORS errors, make sure `CLIENT_URL=*` in your `.env.local`

## For Production/Internet Access

To make your site accessible from the internet (not just local network), you'll need:
1. A domain name or use a service like ngrok
2. Port forwarding on your router
3. A hosting service (Vercel, Railway, etc.) for production deployment

For quick testing, you can use ngrok:
```bash
npm install -g ngrok
ngrok http 3000
```

Then share the ngrok URL with friends (works from anywhere, not just local network).

