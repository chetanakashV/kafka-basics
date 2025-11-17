require('dotenv').config()
const { Kafka } = require('kafkajs')

const KafkaConnection = new Kafka({
    clientId: process.env.CLIENT_ID,
    brokers: process.env.CONTACT_POINTS.split(',')
})

module.exports = KafkaConnection;