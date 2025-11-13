# Quick Deploy Guide 🚀

Get your website live in 5 minutes!

## Easiest Option: Railway (All-in-One)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Deploy to Railway

1. Go to [railway.app](https://railway.app) and sign up
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your repository
4. Railway will auto-detect and start deploying!

### Step 3: Configure Environment Variables

After deployment starts, go to **Settings** → **Variables**:

**For Backend Service:**
```
NODE_ENV=production
CLIENT_URL=https://YOUR-FRONTEND-URL.railway.app
```

**For Frontend Service:**
```
NEXT_PUBLIC_SERVER_URL=https://YOUR-BACKEND-URL.railway.app
```

### Step 4: Get Your URLs

1. Railway will give you URLs for each service
2. Update the environment variables with the actual URLs
3. Redeploy if needed

### Step 5: Share Your Site! 🎉

Your friends can now access your website from anywhere!

---

## Alternative: Render (Free Tier)

1. Go to [render.com](https://render.com)
2. **New** → **Web Service**
3. Connect GitHub repo
4. Use the `render.yaml` file (already configured!)
5. Deploy!

**Note:** Free tier spins down after inactivity. Upgrade for always-on service.

---

## Need Help?

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions and troubleshooting.

