import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Job from "./models/Jobs.model.js";
import { initializeDB } from "./db/db.connect.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors({ origin: "*" }));
app.use(express.json());

// Connect DB
initializeDB();

// Routes
app.get("/", (_req, res) => res.send("Intern House API is running"));

// POST a job
app.post("/api/jobs", async (req, res) => {
  try {
    let payload = req.body;
    if (typeof payload.qualifications === "string") {
      payload.qualifications = payload.qualifications
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
    }
    const job = await Job.create(payload);
    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET all jobs
app.get("/api/jobs", async (_req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET job by ID
app.get("/api/jobs/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(400).json({ message: "Invalid job id" });
  }
});

// DELETE job by ID
app.delete("/api/jobs/:id", async (req, res) => {
  try {
    const deleted = await Job.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Job not found" });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ message: "Invalid job id" });
  }
});

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ API listening on :${PORT}`));
