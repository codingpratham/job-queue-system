import Express, { type Request, type Response } from "express";
import { jobQueue } from "../queue/queue.js";

export const router = Express.Router();

router.post("/", async (req: Request, res: Response) => {
  const { type, payload } = req.body;

  const job = await jobQueue.add(type, payload, {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 5000,
    },
  });

  return res.json({
    message: "Job added to queue",
    jobId: job.id,
  });
});
