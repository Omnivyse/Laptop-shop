## LaptopShop (Brothers Laptop Shop)

Full‑stack laptop store built with:

- Next.js (App Router, JavaScript only – no TypeScript in the frontend)
- Tailwind CSS for styling
- Node.js API routes with MongoDB + Mongoose

---

### Deploy (Vercel + MongoDB)

To deploy the **frontend and API on Vercel** and use **MongoDB on Atlas or Railway**, follow the step-by-step guide:

- **[DEPLOYMENT.md](./DEPLOYMENT.md)** – MongoDB setup, Vercel deploy, and env vars.

---

### 1. Configure environment variables (local)

Create a `.env.local` file in the project root by copying the example:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local` and set:

- `MONGODB_URI` – your MongoDB connection string
- `NEXT_PUBLIC_BASE_URL` – usually `http://localhost:3000` for local development

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser to see the site.

### 4. Seed the database

After the dev server is running and `.env.local` is configured, seed initial laptop data:

```bash
curl -X POST http://localhost:3000/api/seed
```

This will insert example laptops (Dell XPS 13, MacBook Pro, ASUS ROG Strix) into MongoDB.  
The homepage reads data from `/api/laptops` and shows the **Popular Laptops** and **Shop by Category** sections.
