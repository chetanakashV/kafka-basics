const express = require('express');
const router = express.Router();
const { subscribeTopic }  = require('../Core/Consumer');

router.put('/subscribe/:topic', async (req, res) => {
    try {
        const config = req.body?.config || {}; 
        await subscribeTopic(req.params.topic, config);

    } catch (error) {
        console.error("Error while subscribing to topic: ", error); 
        return res.status(500).json({status: 500, error })
    }
})


module.exports = router; 