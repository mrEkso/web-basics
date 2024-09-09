const express = require('express');
const router = express.Router();

/* welcome */
router.get('/', (req, res) => {
    res.render('login');
});

router.post('/chat', (req, res) => {
    const { username, room } = req.body;
    res.render('index', { username, room });
});

module.exports = router;
