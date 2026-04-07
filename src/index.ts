import "dotenv/config";
import express from "express";
import { router } from "./routes/job.r.js";

const app = express();
app.use(express.json());

app.use("/job", router);

app.listen(process.env.PORT, () => {
  console.log("Server is running on port 3000");
});
