import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import ropeOptimizer from "./routes/ropeOptimizer.js";
import crewTime from "./routes/crewTime.js";
import costing from "./routes/costing.js";
import schedule from "./routes/schedule.js";
import pdf from "./routes/pdf.js";
import perDrop from "./routes/perDrop.js";
import aiAccuracy from "./routes/aiAccuracy.js";
import ropeIntelligence from "./routes/ropeIntelligence.js";
import timeReality from "./routes/timeReality.js";
import buildingModel from "./routes/buildingModel.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/rope", ropeOptimizer);
app.use("/crew-time", crewTime);
app.use("/cost", costing);
app.use("/schedule", schedule);
app.use("/pdf", pdf);
app.use("/per-drop", perDrop);
app.use("/ai-accuracy", aiAccuracy);
app.use("/rope-intel", ropeIntelligence);
app.use("/time-reality", timeReality);
app.use("/building-model", buildingModel);

app.get("/health", (_, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () =>
  console.log("Backend running on port", PORT)
);
