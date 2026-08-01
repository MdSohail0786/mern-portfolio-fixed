exports.validateContact = (req, res, next) => {
  const { name, email, message } = req.body

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({ error: 'Name must be at least 2 characters.' })
  }

  const emailRe = /^\S+@\S+\.\S+$/
  if (!email || !emailRe.test(email.trim())) {
    return res.status(400).json({ error: 'A valid email address is required.' })
  }

  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    return res.status(400).json({ error: 'Message must be at least 10 characters.' })
  }

  // Sanitize: trim & cap length
  req.body.name    = name.trim().slice(0, 100)
  req.body.email   = email.trim().toLowerCase().slice(0, 200)
  req.body.message = message.trim().slice(0, 2000)

  next()
}
