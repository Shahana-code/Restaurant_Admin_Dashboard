# 🚀 Deployment Guide

This guide walks you through deploying your Restaurant Admin Dashboard to production.

## Prerequisites

- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (Free Tier)
- [Render](https://render.com/) account (Free Tier for backend)
- [Netlify](https://www.netlify.com/) account (Free Tier for frontend)
- GitHub repository (optional but recommended)

---

## Step 1: MongoDB Atlas Setup

1. **Create a Free Cluster**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Click "Build a Database" → Select "Free" tier
   - Choose your cloud provider and region

2. **Configure Network Access**
   - Navigate to "Network Access" in the sidebar
   - Click "Add IP Address"
   - Select **"Allow Access from Anywhere"** (`0.0.0.0/0`)
   - Click "Confirm"

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create a username and strong password (save these!)
   - Set role to "Atlas Admin" or "Read and Write to any database"

4. **Get Connection String**
   - Go to "Database" → Click "Connect"
   - Select "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://<username>:<password>@cluster0...`)
   - **Important**: Replace `<password>` with your actual password

---

## Step 2: Backend Deployment (Render)

1. **Push Code to GitHub** (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Create Web Service on Render**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → Select "Web Service"
   - Connect your GitHub repository
   - Select the `backend` folder as root directory

3. **Configure Build Settings**
   - **Name**: `restaurant-admin-api` (or your choice)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

4. **Add Environment Variables**
   Click "Advanced" → "Add Environment Variable":
   
   ```
   MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/restaurant-admin
   PORT=5000
   NODE_ENV=production
   FRONTEND_URL=https://your-app-name.netlify.app
   ```
   
   > Note: You'll update `FRONTEND_URL` after deploying the frontend

5. **Deploy**
   - Click "Create Web Service"
   - Wait for the build to complete (~2-5 minutes)
   - Copy your backend URL (e.g., `https://restaurant-admin-api.onrender.com`)

6. **Seed the Database** (Optional)
   - Go to Shell tab in Render
   - Run: `node seed.js`

---

## Step 3: Frontend Deployment (Netlify)

1. **Update API URL**
   
   Create `frontend/.env.production`:
   ```bash
   VITE_API_URL=https://your-render-backend.onrender.com
   ```

2. **Build the Frontend Locally** (Optional - to test)
   ```bash
   cd frontend
   npm run build
   ```

3. **Deploy to Netlify**
   
   **Option A: Netlify CLI**
   ```bash
   npm install -g netlify-cli
   cd frontend
   netlify deploy --prod
   ```
   
   **Option B: Netlify Dashboard**
   - Go to [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Connect GitHub and select your repository
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Redirects**: A `_redirects` file has been added to `public/` to handle SPA routing (`/* /index.html 200`)
   - **Environment variables**:
     ```
     VITE_API_URL=https://your-render-backend.onrender.com
     ```
   - Click "Deploy site"

4. **Copy Your Netlify URL**
   - After deployment, copy your URL (e.g., `https://restaurant-admin-dashboard.netlify.app`)

---

## Step 4: Update CORS Configuration

1. **Go back to Render** (Backend)
   - Navigate to your web service
   - Go to "Environment" tab
   - Update the `FRONTEND_URL` variable:
     ```
     FRONTEND_URL=https://your-actual-app.netlify.app
     ```
   - Click "Save Changes"
   - Render will automatically redeploy

---

## Step 5: Verify Deployment

1. **Test Backend API**
   ```bash
   curl https://your-backend.onrender.com/health
   ```
   Should return: `{"status":"OK"}`

2. **Test Frontend**
   - Open your Netlify URL in a browser
   - Navigate to different pages
   - Test search, filters, and toggles
   - Check browser console for errors

3. **Test Integration**
   - Menu Management → Search should work
   - Orders Dashboard → Data should load
   - Dashboard → Top Sellers should display

---

## 🎯 Post-Deployment Checklist

- [ ] Backend health endpoint responds
- [ ] MongoDB Atlas shows active connections
- [ ] Frontend loads without CORS errors
- [ ] API calls successfully reach backend
- [ ] Search functionality works
- [ ] Toggle availability updates database
- [ ] Top Sellers analytics displays correctly

---

## 🔧 Troubleshooting

### CORS Errors
- Verify `FRONTEND_URL` in Render matches your Netlify URL **exactly**
- Check that both URLs use `https://`
- Redeploy backend after changing environment variables

### Database Connection Issues
- Verify MongoDB Atlas IP whitelist includes `0.0.0.0/0`
- Check connection string (username, password, database name)
- Ensure database user has correct permissions

### Frontend Shows Empty Data
- Run `node seed.js` on Render to populate database
- Check browser Network tab for API call errors
- Verify `VITE_API_URL` is set correctly

---

## 📊 Free Tier Limits

**Render Free Tier**:
- 750 hours/month
- Auto-sleeps after 15 minutes of inactivity
- Cold starts take 30-60 seconds

**Netlify Free Tier**:
- 100 GB bandwidth/month
- 300 build minutes/month
- Unlimited sites

**MongoDB Atlas Free Tier**:
- 512 MB storage
- Shared RAM
- Perfect for prototypes and demos

---

## 🎉 Your App is Live!

**Backend API**: `https://your-backend.onrender.com`  
**Frontend Dashboard**: `https://your-app.netlify.app`

Share your deployed dashboard and showcase your full-stack MERN skills! 🚀
