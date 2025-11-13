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
    - **This is your BACKEND URL - save it!**

**✅ Backend done! Save that URL!**

**💡 What is this URL?** This is where your server runs. You'll need it in the next step.

---

## Step 3: Deploy Frontend (Vercel)

1. Go to [vercel.com](https://vercel.com) and sign up (use GitHub to sign in)
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repository
4. Click **"Deploy"** (don't change any settings)
5. After it deploys, you'll see a URL at the top (like `tycoonkit.vercel.app`)
   - **This is your FRONTEND URL - save it too!**
6. Go to **Settings** → **Environment Variables**
7. Add this variable:
   - Name: `NEXT_PUBLIC_SERVER_URL`
   - Value: Paste the Railway URL from Step 2 (your BACKEND URL)
8. Go back to **Deployments** tab
9. Click the **3 dots** (⋯) on the latest deployment → **Redeploy**

**✅ Frontend done!**

**💡 What are these URLs?** 
- **Frontend URL** = Where users visit your website
- **Backend URL** = Where your server runs (from Step 2)

---

## Step 4: Update Backend CORS

1. Go back to Railway
2. Go to **Settings** → **Variables**
3. Change `CLIENT_URL` value to your Vercel URL from Step 3 (your FRONTEND URL)
   - Example: `https://tycoonkit.vercel.app`
4. Railway will automatically redeploy

**✅ All done!**

**💡 Why?** This tells your backend to allow connections from your frontend.

---

## Your Website is Live! 🎉

- **Frontend URL**: Your Vercel URL (share this with friends!)
  - Example: `https://tycoonkit.vercel.app`
- **Backend URL**: Your Railway URL (keep this private, only used for configuration)
  - Example: `https://tycoonkit-production.up.railway.app`

**💡 Still confused about URLs?** See [URL_EXPLANATION.md](./URL_EXPLANATION.md) for a detailed explanation!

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

