const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const PageData = require('../models/PageData');

// Guardar datos de la página (protegido)
router.post('/save', auth, async (req, res) => {
  try {
    const { title, content } = req.body;
    const entry = await PageData.create({ user: req.user.id, title, content });
    res.json({ ok: true, entry });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
