import { Kafka } from "kafkajs";

export const kafka = new Kafka({
  clientId: "my-kafka-app",
  brokers: ["host.docker.internal:9092"],
});
