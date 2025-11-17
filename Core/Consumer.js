const Kafka = require("./Kafka");
const consumer = Kafka.consumer({groupId: 'group1'}); 

let isConsumerConnected = false, subscribedTopics = new Set(); 

const connectConsumer = async () => {
    if(!isConsumerConnected){ await consumer.connect(); isConsumerConnected = true; }
    return consumer; 
}

const subscribeTopic = async (topic, config) => {
    if(!isConsumerConnected){ await consumer.connect(); isConsumerConnected = true; }
    consumer.subscribe({topic, fromBeginning: true, ...config})
}

const disconnectConsumer = async () => {
    if(!isConsumerConnected) return; 
    await consumer.disconnect(); 
    isConsumerConnected = false; 
}

module.exports = { connectConsumer, disconnectConsumer, subscribeTopic }