# Deployment Guide

This guide will help you deploy TycoonKit as a dedicated website accessible from anywhere on the internet.

## Option 1: Railway (Recommended - Easiest)

Railway is great for deploying both frontend and backend together.

### Deploy Backend:

1. **Sign up** at [railway.app](https://railway.app)
2. **Create a new project** → "Deploy from GitHub repo"
3. **Select your repository**
4. **Configure the service:**
   - Root Directory: `/` (or leave empty)
   - Build Command: `npm install`
   - Start Command: `node server/index.js`
5. **Add Environment Variables:**
   ```
   NODE_ENV=production
   PORT=3001
   CLIENT_URL=https://your-frontend-url.railway.app
   ```
6. **Deploy!** Railway will give you a URL like `https://your-app.railway.app`

### Deploy Frontend:

1. **Create another service** in the same Railway project
2. **Configure:**
   - Root Directory: `/`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
3. **Add Environment Variables:**
   ```
   NODE_ENV=production
   NEXT_PUBLIC_SERVER_URL=https://your-backend-url.railway.app
   ```

### Update CORS:

After getting your frontend URL, update the backend's `CLIENT_URL` environment variable to match.

---

## Option 2: Render (Free Tier Available)

### Deploy Backend:

1. **Sign up** at [render.com](https://render.com)
2. **New** → **Web Service**
3. **Connect your GitHub repository**
4. **Configure:**
   - Name: `tycoonkit-backend`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `node server/index.js`
   - Plan: Free
5. **Environment Variables:**
   ```
   NODE_ENV=production
   PORT=10000
   CLIENT_URL=https://your-frontend-url.onrender.com
   ```
6. **Deploy!**

### Deploy Frontend:

1. **New** → **Web Service**
2. **Configure:**
   - Name: `tycoonkit-frontend`
   - Environment: `Node`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Plan: Free
3. **Environment Variables:**
   ```
   NODE_ENV=production
   NEXT_PUBLIC_SERVER_URL=https://tycoonkit-backend.onrender.com
   ```

**Note:** Free tier on Render spins down after 15 minutes of inactivity. Consider upgrading for always-on service.

---

## Option 3: Vercel (Frontend) + Railway/Render (Backend)

### Deploy Frontend to Vercel:

1. **Sign up** at [vercel.com](https://vercel.com)
2. **Import your GitHub repository**
3. **Configure:**
   - Framework Preset: Next.js
   - Root Directory: `/`
4. **Environment Variables:**
   ```
   NEXT_PUBLIC_SERVER_URL=https://your-backend-url.railway.app
   ```
5. **Deploy!**

### Deploy Backend:

Follow Option 1 or 2 above for backend deployment.

---

## Option 4: All-in-One on Railway (Simplest)

Railway can handle both services in one project:

1. **Create a Railway project**
2. **Add two services:**
   - Service 1 (Backend): `node server/index.js`
   - Service 2 (Frontend): `npm run build && npm start`
3. **Set environment variables** for each service
4. **Railway will give you URLs for both**

---

## Environment Variables Reference

### Backend (.env):
```env
NODE_ENV=production
PORT=3001
CLIENT_URL=https://your-frontend-domain.com
HOST=0.0.0.0
```

### Frontend (.env.local):
```env
NEXT_PUBLIC_SERVER_URL=https://your-backend-domain.com
```

---

## Post-Deployment Checklist

- [ ] Backend is accessible at your backend URL
- [ ] Frontend can connect to backend (check browser console)
- [ ] Socket.io connections work (test chat)
- [ ] CORS is configured correctly
- [ ] Environment variables are set
- [ ] Custom domain configured (optional)

---

## Custom Domain Setup

### Railway:
1. Go to your service → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Render:
1. Go to your service → Settings → Custom Domains
2. Add your domain
3. Configure DNS

### Vercel:
1. Go to your project → Settings → Domains
2. Add your domain
3. Configure DNS

---

## Troubleshooting

**Socket.io not connecting:**
- Make sure `CLIENT_URL` matches your frontend URL exactly
- Check that WebSocket connections are allowed (Railway/Render support this)

**CORS errors:**
- Verify `CLIENT_URL` environment variable is set correctly
- For development, you can use `CLIENT_URL=*` (not recommended for production)

**Build failures:**
- Make sure all dependencies are in `package.json`
- Check build logs for specific errors

**Data persistence:**
- Current setup uses JSON files (data resets on redeploy)
- For production, consider migrating to a database (MongoDB, PostgreSQL, etc.)

---

## Database Migration (Future)

For production, you should migrate from JSON files to a real database:

1. **MongoDB Atlas** (Free tier available)
2. **PostgreSQL** (via Railway/Render)
3. **Supabase** (Free tier available)

This ensures data persists across deployments.

---

## Need Help?

- Check the hosting provider's documentation
- Review build logs for errors
- Test locally first with production environment variables

