# Super Simple Deployment Guide 🚀

Deploy in 3 steps! (Vercel + Railway)

---

## Step 1: Push to GitHub

1. Open terminal in your project folder
2. Run these commands:

```bash
git init
git add .
git commit -m "Deploy"
git branch -M main
```

3. Go to [github.com](https://github.com) and create a new repository
4. Copy the repository URL (looks like: `https://github.com/yourusername/tycoonkit.git`)
5. Run:

```bash
git remote add origin YOUR_REPO_URL_HERE
git push -u origin main
```

---

## Step 2: Deploy Backend (Railway)

1. Go to [railway.app](https://railway.app) and sign up (use GitHub to sign in)
2. Click **"New Project"**
3. Click **"Deploy from GitHub repo"**
4. Select your repository
5. Railway will start deploying automatically!
6. Wait for it to finish, then click on the service
7. Go to **Settings** → **Variables**
8. Add this variable:
   - Name: `CLIENT_URL`
   - Value: `*` (just a star/asterisk)
9. Go to **Settings** → **Generate Domain**
10. Copy the URL (looks like: `https://tycoonkit-production.up.railway.app`)

**✅ Backend done! Save that URL!**

---

## Step 3: Deploy Frontend (Vercel)

1. Go to [vercel.com](https://vercel.com) and sign up (use GitHub to sign in)
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repository
4. Click **"Deploy"** (don't change any settings)
5. After it deploys, go to **Settings** → **Environment Variables**
6. Add this variable:
   - Name: `NEXT_PUBLIC_SERVER_URL`
   - Value: Paste the Railway URL from Step 2 (the one you saved!)
7. Go back to **Deployments** tab
8. Click the **3 dots** (⋯) on the latest deployment → **Redeploy**

**✅ Frontend done!**

---

## Step 4: Update Backend CORS

1. Go back to Railway
2. Go to **Settings** → **Variables**
3. Change `CLIENT_URL` value to your Vercel URL (looks like: `https://tycoonkit.vercel.app`)
4. Railway will automatically redeploy

**✅ All done!**

---

## Your Website is Live! 🎉

- **Frontend URL**: Your Vercel URL (share this with friends!)
- **Backend URL**: Your Railway URL (keep this private)

---

## Troubleshooting

**If chat/matches don't work:**
- Make sure `NEXT_PUBLIC_SERVER_URL` in Vercel matches your Railway URL exactly
- Make sure `CLIENT_URL` in Railway matches your Vercel URL exactly
- Wait 2 minutes after changing variables for redeploy to finish

**If you see errors:**
- Check the browser console (F12) for error messages
- Make sure both Railway and Vercel show "Deployed" status

---

That's it! Your website is now live on the internet! 🌐

