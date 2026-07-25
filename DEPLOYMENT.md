# 🚀 Deployment Guide (Android)

## ✅ Pre-Deployment Checklist

- ✅ Code is on GitHub: https://github.com/saadquerys1-del/Nba-badminton-bookings
- ✅ Environment files configured
- ✅ API endpoints ready

---

## 📱 Deploy from Android (15 minutes)

### **Step 1: Create Vercel Account (Frontend Hosting)**

**On your Android phone:**

1. Open Chrome/Firefox
2. Go to `vercel.com`
3. Click **"Sign Up"**
4. Choose **"Continue with GitHub"**
5. Login with your GitHub account (`saadquerys1-del`)
6. Authorize Vercel to access your repos

---

### **Step 2: Deploy Frontend to Vercel**

1. After login, click **"New Project"**
2. Find and select **`Nba-badminton-bookings`**
3. Click **"Import"**
4. **Important:** Select **`frontend`** as root directory
5. Under "Environment Variables", add:
   ```
   VITE_API_URL = https://nba-badminton-api.railway.app
   ```
6. Click **"Deploy"**
7. **Wait 3-5 minutes** ⏳

**You'll get a link like:**
```
https://nba-badminton-bookings.vercel.app
```

✅ **Frontend is LIVE!**

---

### **Step 3: Create Railway Account (Backend Hosting)**

1. Go to `railway.app`
2. Click **"Start Project"**
3. Select **"Deploy from GitHub"**
4. Authorize Railway
5. Select **`Nba-badminton-bookings`** repo

---

### **Step 4: Deploy Backend to Railway**

1. After importing, Railway auto-detects it's a Node.js project
2. Click **"Deploy"**
3. Set Environment Variables:
   - `PORT` = `5000`
   - `MONGODB_URI` = Get from MongoDB Atlas (see Step 5)
   - `JWT_SECRET` = `your_secret_key_123`
   - `NODE_ENV` = `production`
4. **Wait 3-5 minutes** ⏳

**You'll get a domain like:**
```
https://nba-badminton-api.railway.app
```

✅ **Backend is LIVE!**

---

### **Step 5: Setup MongoDB (Database)**

1. Go to `mongodb.com`
2. Sign up with your email
3. Create a **Free Cluster**
4. Copy your connection string:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/badminton-booking
   ```
5. Add this to Railway environment variables as `MONGODB_URI`

---

## 🎉 Your App is Now LIVE!

**Frontend URL:** `https://nba-badminton-bookings.vercel.app`
**Backend URL:** `https://nba-badminton-api.railway.app`

**Share this link with anyone!** They can book courts from their phone/browser.

---

## ❓ Common Issues

**Issue: "API not connecting"**
- Solution: Check MONGODB_URI in Railway dashboard

**Issue: "Page shows loading forever"**
- Solution: Clear browser cache (Ctrl+Shift+Delete)

**Issue: "Deploy failed"**
- Solution: Check GitHub logs in Vercel/Railway dashboard

---

## 📊 Monitoring (From Android)

**Check Vercel Status:**
- Go to `vercel.com/dashboard`
- See deployment history

**Check Railway Status:**
- Go to `railway.app/dashboard`
- See backend logs

---

## 🔄 Update Your App Later

Whenever you push code to GitHub:
1. Vercel auto-redeploys frontend (5 mins)
2. Railway auto-redeploys backend (5 mins)

**No manual action needed!** ✨

---

## 📞 Support

If deployment fails:
1. Check GitHub repo for errors
2. See Vercel/Railway logs
3. Contact Vercel/Railway support

**Good luck! 🚀**
