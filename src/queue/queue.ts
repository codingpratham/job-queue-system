import { Queue } from "bullmq";

const redisUrl = process.env.REDIS_URL ? new URL(process.env.REDIS_URL) : null;
const connection = redisUrl ? {
  host: redisUrl.hostname,
  port: parseInt(redisUrl.port, 10),
  password: redisUrl.password,
  username: redisUrl.username,
  tls: redisUrl.protocol === 'rediss:' ? {} : undefined,
} : {
  host: process.env.REDIS_HOST || "localhost",
  port: parseInt(process.env.REDIS_PORT || "6379", 10),
  password: process.env.REDIS_PASSWORD,
};

export const jobQueue = new Queue("job-queue", {
  connection,
});
