const express = require('express');
const router = express.Router();

router.get('/users', (req, res) => {
    const userData = 
    [
        {
            "name": "Devvratt",
            "name": "Anand",
            "project": "Quick Bulletin"
    }

    ]
    res.send(userData)
});

module.exports = router;