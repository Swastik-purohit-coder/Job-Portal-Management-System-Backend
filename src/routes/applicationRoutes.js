const express = require("express");

const {
  applyForJob,
  getAllApplications,
  getApplicationsByJob,
  deleteApplication,
} = require("../controllers/applicationController");

const validateApplication = require("../middleware/validateApplication");

const router = express.Router();

router.post("/", validateApplication , applyForJob);

router.get("/", getAllApplications);

router.get("/job/:jobId", getApplicationsByJob);

router.delete("/:id", deleteApplication);

module.exports = router;