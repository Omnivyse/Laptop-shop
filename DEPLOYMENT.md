# Deploying Brothers Laptop Shop

This app is a **single Next.js project**: the frontend (pages) and backend (API routes under `/api`) run together. You have two deployment options:

- **Recommended:** Frontend + API on **Vercel**, database on **MongoDB Atlas** (or Railway MongoDB).
- **Alternative:** Use **Railway** only for MongoDB; the app (front + API) still runs entirely on **Vercel**.

---

## 1. Set up MongoDB (database)

You need a MongoDB database in the cloud. Use **one** of these:

### Option A: MongoDB Atlas (recommended, free tier)

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and create an account.
2. Create a **free cluster** (e.g. M0).
3. Under **Database Access** → Add user: set username and password (save the password).
4. Under **Network Access** → Add IP: allow `0.0.0.0/0` (so Vercel can connect).
5. In the cluster, click **Connect** → **Drivers** → copy the connection string. It looks like:
   ```text
   mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/DATABASE?retryWrites=true&w=majority
   ```
   Replace `USERNAME`, `PASSWORD`, and optionally `DATABASE` (e.g. `laptop-shop`).

### Option B: Railway MongoDB

1. Go to [railway.app](https://railway.app) and sign in.
2. **New Project** → **Deploy MongoDB** (or **Add Plugin** → MongoDB).
3. After deploy, open the MongoDB service → **Variables** or **Connect** and copy the `MONGO_URL` (or similar) connection string.

Use this connection string as `MONGODB_URI` in the next step.

---

## 2. Deploy the app on Vercel (frontend + API)

The whole Next.js app (pages and API routes) runs on Vercel. There is no separate “backend” server to deploy on Railway for this project.

### Steps

1. Go to [vercel.com](https://vercel.com) and sign in (e.g. with GitHub).
2. Click **Add New** → **Project**.
3. Import your GitHub repo: **Omnivyse/Laptop-shop** (or the repo you pushed).
4. **Root Directory:** leave default or set to the folder that contains `package.json` (e.g. `laptop-shop` if the repo root is the parent).
5. **Environment variables** – add these in the Vercel project (Settings → Environment Variables or during import):

   | Name                     | Value                                                                 | Notes                    |
   |--------------------------|-----------------------------------------------------------------------|--------------------------|
   | `MONGODB_URI`            | Your MongoDB connection string from Step 1                            | Required for DB          |
   | `NEXT_PUBLIC_BASE_URL`   | `https://YOUR_VERCEL_DOMAIN.vercel.app`                               | Optional; see below      |

   - **MONGODB_URI:** Paste the Atlas or Railway MongoDB connection string.
   - **NEXT_PUBLIC_BASE_URL:** After the first deploy, Vercel gives you a URL (e.g. `laptop-shop-xxx.vercel.app`). Set:
     ```text
     NEXT_PUBLIC_BASE_URL=https://laptop-shop-xxx.vercel.app
     ```
     (Use your real Vercel URL.) If you leave this blank, the app will use `VERCEL_URL` automatically; setting it explicitly is useful for custom domains later.

6. Click **Deploy**. Vercel will build and run your Next.js app (frontend + API).

### After first deploy

- If you added `NEXT_PUBLIC_BASE_URL` after deploying, go to **Deployments** → latest deployment → **Redeploy** so the new env var is applied.
- Open your Vercel URL. You should see the site; products will load once MongoDB is connected.
- Admin panel: `https://YOUR_VERCEL_DOMAIN.vercel.app/admin` (default password on first use: **Bolor0502**).

---

## 3. Where “backend” and Railway fit

- **Backend in this repo:** The “backend” is the Next.js API routes (`/api/laptops`, `/api/auth`, etc.). They run as **serverless functions on Vercel**. You do **not** need a separate Node server on Railway for this.
- **Railway:** Use it for **MongoDB** (Option B in Step 1) if you prefer. The app code still runs only on Vercel; only the database is on Railway.
- **If you later want a separate API on Railway:** You would need to move the API routes into a separate Node/Express (or similar) app and deploy that on Railway, then point the frontend to the Railway API URL. That would require code changes and is not needed for the current setup.

---

## 5. Summary

| Part           | Where it runs   | What you do                                      |
|----------------|-----------------|--------------------------------------------------|
| Frontend       | Vercel          | Deploy the GitHub repo; add env vars             |
| API (backend)  | Vercel          | Same deploy; no extra step                       |
| Database       | Atlas or Railway| Create cluster / MongoDB plugin; set `MONGODB_URI`|

**Quick checklist**

1. Create MongoDB (Atlas or Railway) and copy the connection string.
2. In Vercel: import repo, set `MONGODB_URI` (and optionally `NEXT_PUBLIC_BASE_URL`).
3. Deploy. Open the Vercel URL and test `/` and `/admin`.
