const Contact    = require('../models/Contact')
const nodemailer = require('nodemailer')

// ── Mailer (lazy init so the server still starts without email config) ──
let transporter = null
if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })
}

// ── POST /api/contact ─────────────────────────────────────────────
exports.submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body

    // Save to MongoDB
    const contact = await Contact.create({
      name,
      email,
      message,
      ipAddress: req.ip,
    })

    // Fire-and-forget email notification
    if (transporter) {
      transporter
        .sendMail({
          from:    process.env.EMAIL_USER,
          to:      process.env.EMAIL_TO || process.env.EMAIL_USER,
          subject: `[Portfolio] New message from ${name}`,
          html: `
            <div style="font-family:sans-serif;max-width:600px">
              <h2 style="color:#00d4ff">New Portfolio Contact</h2>
              <table style="border-collapse:collapse;width:100%">
                <tr><td style="padding:8px 0;color:#888"><strong>Name</strong></td><td>${name}</td></tr>
                <tr><td style="padding:8px 0;color:#888"><strong>Email</strong></td><td>${email}</td></tr>
                <tr><td style="padding:8px 0;color:#888;vertical-align:top"><strong>Message</strong></td><td>${message}</td></tr>
              </table>
            </div>
          `,
        })
        .catch(err => console.error('[Mailer]', err.message))
    }

    res.status(201).json({
      success: true,
      message: "Message received. I'll respond within 24 hours.",
      id:      contact._id,
    })
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message)
      return res.status(400).json({ error: errors.join(', ') })
    }
    console.error('[Contact submit]', err)
    res.status(500).json({ error: 'Server error — please try again.' })
  }
}

// ── GET /api/contact  (admin / internal use) ──────────────────────
exports.getContacts = async (req, res) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page) || 1)
    const limit = Math.min(50, parseInt(req.query.limit) || 20)
    const skip  = (page - 1) * limit

    const [contacts, total] = await Promise.all([
      Contact.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      Contact.countDocuments(),
    ])

    res.json({
      success: true,
      data:    contacts,
      meta:    { total, page, limit, pages: Math.ceil(total / limit) },
    })
  } catch (err) {
    console.error('[Get contacts]', err)
    res.status(500).json({ error: 'Failed to fetch contacts.' })
  }
}

// ── PATCH /api/contact/:id/status ────────────────────────────────
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body
    if (!['unread', 'read', 'replied'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value.' })
    }
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
    if (!contact) return res.status(404).json({ error: 'Contact not found.' })
    res.json({ success: true, data: contact })
  } catch (err) {
    res.status(500).json({ error: 'Failed to update status.' })
  }
}
