import { Worker } from "bullmq";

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
    connection: {
      host: "localhost",
      port: 6379,
    },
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
