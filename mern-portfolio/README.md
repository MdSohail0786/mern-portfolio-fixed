# ⬡ Sohail Sayed — Space Station Portfolio
### MERN Stack | React + Vite · Node.js · Express · MongoDB

A futuristic space-station themed developer portfolio with a full MERN stack backend.

---

## 📁 Project Structure

```
mern-portfolio/
├── frontend/                    # React + Vite SPA
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/              # Navbar, Cursor, Footer, LoadingScreen
│   │   │   ├── sections/        # Hero, About, Skills, Projects, Architecture, Contact
│   │   │   └── three/           # StarsCanvas, ParticleField
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── vite.config.js           # Proxy /api → localhost:5000
│
├── backend/                     # Node.js + Express API
│   ├── controllers/
│   │   └── contactController.js
│   ├── models/
│   │   └── Contact.js           # Mongoose schema
│   ├── routes/
│   │   └── contact.js
│   ├── middleware/
│   │   └── validate.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## 🚀 Quick Start (Local Development)

### 1. Clone the repo
```bash
git clone https://github.com/sohailsayed/portfolio.git
cd mern-portfolio
```

### 2. Backend setup
```bash
cd backend
npm install

# Copy and fill in your secrets
cp .env.example .env
# Edit .env: add your MongoDB Atlas URI + Gmail App Password

npm run dev        # starts on http://localhost:5000
```

### 3. Frontend setup (new terminal)
```bash
cd frontend
npm install
npm run dev        # starts on http://localhost:5173
```

Open **http://localhost:5173** — the Vite proxy forwards `/api` requests to port 5000.

---

## 🌐 MongoDB Atlas Setup

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com) and create a free account
2. Create a new **free M0 cluster**
3. Add your IP to the **Network Access** allowlist (or `0.0.0.0/0` for all IPs)
4. Create a **database user** (username + password)
5. Click **Connect → Drivers** and copy the connection string
6. Replace `<username>`, `<password>`, `<cluster>` in your `.env`

---

## 📬 Nodemailer (Gmail) Setup

1. Enable **2-Factor Authentication** on your Gmail account
2. Go to Google Account → Security → **App Passwords**
3. Generate an app password for "Mail"
4. Use that 16-character password as `EMAIL_PASS` in `.env`

> The contact form saves every message to MongoDB **and** emails you a notification.

---

## ☁️ Deployment

### Backend → Render

1. Push your code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo and set **Root Directory** to `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add all `.env` variables under **Environment Variables**
7. Deploy — Render gives you a URL like `https://sohail-portfolio-api.onrender.com`

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo and set **Root Directory** to `frontend`
3. Framework preset: **Vite**
4. Add environment variable:
   ```
   VITE_API_URL=https://sohail-portfolio-api.onrender.com
   ```
5. In `vite.config.js`, update the proxy target to your Render URL for production
6. Deploy — Vercel gives you `https://sohail-portfolio.vercel.app`

> **Update CORS**: add your Vercel URL to `CLIENT_URL` in Render env vars.

---

## 🔒 Security Notes

- Helmet sets secure HTTP headers
- Rate limiting: 100 requests / 15 min per IP
- Input validation + sanitization on all form submissions
- IP address stored for rate-abuse logging (never returned via API)
- JWT ready (auth middleware scaffold included)

---

## 🛠️ Tech Stack

| Layer      | Tech |
|------------|------|
| Frontend   | React 18, Vite, Tailwind CSS, Framer Motion, react-type-animation |
| Backend    | Node.js 18+, Express 4, Mongoose 8 |
| Database   | MongoDB Atlas |
| Email      | Nodemailer (Gmail) |
| Deploy FE  | Vercel |
| Deploy BE  | Render |

---

## 🎨 Customization Checklist

- [ ] Replace `SS` avatar with your actual photo (`/frontend/public/photo.jpg`)
- [ ] Update contact links in `Contact.jsx` and `Footer.jsx`
- [ ] Add your real GitHub project URLs in `Projects.jsx`
- [ ] Drop your resume PDF at `/frontend/public/resume.pdf`
- [ ] Update `EMAIL_TO` in `.env` to your real email
- [ ] Add your real MongoDB Atlas URI to `.env`
