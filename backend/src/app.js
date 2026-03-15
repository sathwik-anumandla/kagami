import express from "express";
import cors from "cors";
import signalsRouter from "../src/routes/signals.js";
import healthRoutes from "./routes/health.js";

const app = express();

app.use(
  cors({
    origin: "*",
  }),
);
app.use(express.json());

app.use("/signals", signalsRouter);
app.use("/health", healthRoutes);

export default app;
