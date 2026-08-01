const express    = require('express')
const mongoose   = require('mongoose')
const cors       = require('cors')
const helmet     = require('helmet')
const rateLimit  = require('express-rate-limit')
const path       = require('path')
require('dotenv').config()

const contactRoutes = require('./routes/contact')

const app = express()

// ── Security headers ──────────────────────────────────────────────
app.use(helmet({ contentSecurityPolicy: false }))

// ── Rate limiting ─────────────────────────────────────────────────
app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 min
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests — please try again later.' },
  })
)

// ── CORS ──────────────────────────────────────────────────────────
app.use(
  cors({
    origin: [
      process.env.CLIENT_URL || 'http://localhost:5173',
      'http://localhost:4173',
    ],
    credentials: true,
  })
)

// ── Body parsing ──────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true }))

// ── Routes ────────────────────────────────────────────────────────
app.use('/api/contact', contactRoutes)

// ── Health check ──────────────────────────────────────────────────
app.get('/api/health', (_req, res) =>
  res.json({ status: 'online', timestamp: new Date().toISOString() })
)

// ── Serve frontend in production ──────────────────────────────────
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')))
  app.get('*', (_req, res) =>
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'))
  )
}

// ── Global error handler ──────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('[ERROR]', err.stack)
  res.status(err.status || 500).json({
    error:
      process.env.NODE_ENV === 'production'
        ? 'Something went wrong'
        : err.message,
  })
})

// ── Connect to MongoDB and start server ───────────────────────────
const PORT = process.env.PORT || 5000

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅  MongoDB connected')
    app.listen(PORT, () =>
      console.log(`🚀  Server running → http://localhost:${PORT}`)
    )
  })
  .catch(err => {
    console.error('❌  MongoDB connection failed:', err.message)
    process.exit(1)
  })
