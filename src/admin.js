import { kafka } from "./client.js";

async function init() {
  const admin = kafka.admin();
  console.log("Admin Connecting...");
  await admin.connect();
  console.log("Admin connected successfully");

  console.log("Creating Topic [rider updates]");
  await admin.createTopics({
    topics: [
      {
        topic: "riderUpdates",
        numPartitions: 2,
      },
    ],
  });
  console.log("Created Topic [rider updates]");

  console.log("Disconnecting Admin...");
  await admin.disconnect();
}

init()