# Simple E‑Commerce (React + Node + MongoDB)

Free, minimal starter with:
- Backend: Node.js + Express + MongoDB (Mongoose)
- Frontend: React (Vite) + Axios
- Features: Product list, add product, simple cart (frontend state), seed data

## Quick Start

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env             # edit if needed
npm run dev                      # starts server at http://localhost:5000
# (optional) Seed sample products:
curl -X POST http://localhost:5000/seed
```

### 2) Frontend
```bash
cd ../frontend
npm install
npm run dev                      # opens http://localhost:3000
```

### 3) Connect MongoDB
- Local MongoDB: make sure MongoDB service is running
- Or use MongoDB Atlas: put the connection string in `backend/.env` as `MONGO_URI`

### Deploy (Free-tier friendly)
- Backend: Render / Railway (use web service)
- Frontend: Vercel / Netlify (set VITE_API_BASE to your backend URL)
- DB: MongoDB Atlas free tier
