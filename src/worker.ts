import { Worker } from "bullmq";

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

export const worker = new Worker(
  "job-queue",
  async (job: any) => {
    console.log("Job received");
    console.log(job.name);
    console.log(job.data);
    if (job.name === "email") {
      console.log("trying");
      throw Error("Failed to send email");
    }
    await new Promise((res) => setTimeout(res, 2000));
    console.log("Job completed");
  },
  {
    connection,
  },
);

worker.on("failed", (job, err) => {
  console.log(job?.name);
  console.log(err);
});
worker.on("completed", (job, err) => {
  console.log(job?.name);
  console.log(err);
});
