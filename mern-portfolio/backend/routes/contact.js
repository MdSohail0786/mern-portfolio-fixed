const express  = require('express')
const router   = express.Router()
const { submitContact, getContacts, updateStatus } = require('../controllers/contactController')
const { validateContact } = require('../middleware/validate')

router.post('/',              validateContact, submitContact)
router.get('/',                                getContacts)    // Protect with auth in production
router.patch('/:id/status',                    updateStatus)

module.exports = router
