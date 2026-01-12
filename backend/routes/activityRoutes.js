const express = require('express');
const router = express.Router();
const Activity = require('../models/Activity');

router.get('/:projectId', async (req, res) => {
    try {
        const logs = await Activity.find({ projectId: req.params.projectId })
            .sort({ createdAt: -1 })
            .limit(20);
        res.json(logs);
    } catch (err) {
        res.status(500).json([]);
    }
});

module.exports = router;