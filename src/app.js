const express = require("express");
const cors = require("cors");

const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Job Portal API Running...");
});

// API Documentation Route
app.get("/api", (req, res) => {
  res.json({
    project: "Job Portal Management System",
    version: "1.0.0",
    endpoints: {
      jobs: [
        "POST /api/jobs",
        "GET /api/jobs",
        "GET /api/jobs/search?title=developer",
        "GET /api/jobs/:id",
        "PUT /api/jobs/:id",
        "DELETE /api/jobs/:id",
      ],
      applications: [
        "POST /api/applications",
        "GET /api/applications",
        "GET /api/applications/job/:jobId",
        "DELETE /api/applications/:id",
      ],
    },
  });
});

// Routes
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

module.exports = app;