const express = require('express');
const router = express.Router();

/* welcome */
router.get('/', (req, res) => {
    res.render('index');
});

module.exports = router;
