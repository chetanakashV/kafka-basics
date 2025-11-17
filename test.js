const {Kafka} = require("kafkajs");

const kafka = new Kafka({
  clientId: "example-app",
  brokers: ["localhost:9092"], // update if needed
});

const topic = "my-topic";

async function run() {
  const admin = kafka.admin();
  await admin.connect();

  // Create topic if not exists
  const topics = await admin.listTopics();
  if (!topics.includes(topic)) {
    console.log(`Creating topic "${topic}"...`);
    await admin.createTopics({
      topics: [
        {
          topic: topic,
          numPartitions: 1,
          replicationFactor: 1,
        },
      ],
    });
    console.log("Topic created!");
  } else {
    console.log(`Topic "${topic}" already exists.`);
  }
  await admin.disconnect();

  // --- Producer ---
  const producer = kafka.producer();
  await producer.connect();

  // --- Consumer ---
  const consumer = kafka.consumer({ groupId: "test-group" });
  await consumer.connect();
  await consumer.subscribe({ topic, fromBeginning: true });

  consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log(
        `[Consumer] Key: ${message.key?.toString()} | Value: ${message.value?.toString()}`
      );
    },
  });

  // Send messages every 1 sec
  setInterval(async () => {
    const key = `key-${Date.now()}`;
    const value = `Hello at ${new Date().toISOString()}`;

    await producer.send({
      topic,
      messages: [{ key, value }],
    });

    console.log(`[Producer] Sent -> ${key}: ${value}`);
  }, 1000);
}

run().catch(console.error);
