const validateApplication = (req, res, next) => {
  const { applicantName, email, jobId } = req.body;

  if (!applicantName || !email || !jobId) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  next();
};

module.exports = validateApplication;