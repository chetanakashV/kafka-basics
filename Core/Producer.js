const Kafka = require("./Kafka"); 
const producer = Kafka.producer(); 

let isProducerConnected = false; 

const sendMessage = async (topic, messages) => {
    if(!isProducerConnected) {
        await producer.connect(); 
        isProducerConnected = true; 
    }

    await producer.send({ topic, messages })
}


const  disconnectProducer = async () => {
    if(!isProducerConnected) return; 
    await producer.disconnect();
    isProducerConnected = false; 
}

module.exports = { sendMessage, disconnectProducer }