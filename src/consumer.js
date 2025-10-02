import { kafka } from "./client.js";

const group = process.argv[2]

async function init() {
  const consumer = kafka.consumer({groupId: group});

    console.log("Connecting consumer...");
    await consumer.connect()
    console.log("Consumer connected successfully")

    await consumer.subscribe({ topics: ["riderUpdates"], fromBeginning: true });

    await consumer.run({
        eachMessage: async ({ topic, partition, message, heartbeat, pause }) => {
            console.log(
              `[${group}: ${topic}]: PARTION: ${partition}: `, message.value.toString()
            );
        }
    })

}

init()