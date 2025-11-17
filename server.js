const express = require('express')
const app = express();

require('dotenv').config();
const port = process.env.SERVER_PORT;

const Admin = require('./Controllers/Admin'); 
const Producer = require('./Controllers/Producer');
const Consumer = require('./Controllers/Consumer');

const { connectConsumer } = require('./Core/Consumer')

app.use(express.json())

app.use('/admin', Admin);
app.use('/producer', Producer);
app.use('/consumer', Consumer);

app.listen(port, async () => {
    console.log("Server is running on localhost, ", port);
    const consumer = await connectConsumer();
    consumer.run({
        eachMessage: async ({topic, partition, message}) => {
            console.log(`Received message from ${topic}: ${message}`);
        }
    })
})