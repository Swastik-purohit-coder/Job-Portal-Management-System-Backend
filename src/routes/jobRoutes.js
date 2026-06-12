const express = require("express");

const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
  searchJobs,
} = require("../controllers/jobController");

const validateJob = require("../middleware/validateJob");

const router = express.Router();

router.post("/", validateJob, createJob);

router.get("/", getAllJobs);

router.get("/search", searchJobs);

router.get("/:id", getJobById);

router.put("/:id", updateJob);

router.delete("/:id", deleteJob);

module.exports = router;