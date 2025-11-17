const express = require('express');
const router = express.Router();

const { getAdmin, disconnectAdmin } = require('../Core/Admin')

router.get('/topics', async (req, res) => {
    try {
        const admin = await getAdmin();
        const topics = await admin.listTopics();
        return res.status(200).json({status: 200, data: topics})
    } catch (error) {
        console.error("Error while getting topics from kafka: ", error);
        return res.status(500).json({status: 500, error})
    }
})

router.get('/groups', async (req, res) => {
    try {
        const admin = await getAdmin();
        const groups = await admin.listGroups();
        return res.status(200).json({status: 200, data: groups})
    } catch (error) {
        console.error("Error while getting groups from kafka: ", error);
        return res.status(500).json({status: 500, error})
    }
})

router.post('/topic', async (req, res) => {
    try {
        const admin = await getAdmin();
        
        if(!req.body) return res.status(400).json({ status: 500, error: "Invalid Payload"});
        const {topicName, numPartitions = 1, replicationFactor = 1} = req.body; 
        if(!topicName) return res.status(400).json({status: 400, error: "Invalid Topic Name"});
        
        await admin.createTopics({
            topics: [
                {
                    topic: topicName,
                    numPartitions,
                    replicationFactor
                }
            ]
        })
        return res.status(200).json({status: 200, data: "topic created successfully!"});
    } catch (error) {
        console.error("Error while creating a topic: ", error); 
        return res.status(500).json({status: 500, error});
    }
})

module.exports = router; 