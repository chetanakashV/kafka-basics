const express = require('express');
const router = express.Router(); 

const { sendMessage, disconnectProducer } = require('../Core/Producer');

router.post('/message', async (req, res) => {
    const {topic, messages} = req.body;
    try {

        if(!topic) return res.status(400).json({ status: 400, error: "Topic is required"});
        if(!messages) return res.status(400).json({ status: 400, error: "Messages are required"});
        if(messages.every(message => message.key && message.value))
            return res.status(400).json({ status: 400, error: "Invalid Messages"});

        await sendMessage(topic, messages);

        return res.status(200).json({ status: 200, data: "Messages sent successfully!! "});

    } catch (error) {
        console.error("Error while sending message from producer: ", error);
        return res.status(500).json({status: 500, error})
    }
})

module.exports = router; 