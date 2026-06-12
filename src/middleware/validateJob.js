const validateJob = (req, res, next) => {
  const { title, company, location, salary, description } = req.body;

  if (
    !title ||
    !company ||
    !location ||
    !salary ||
    !description
  ) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  next();
};

module.exports = validateJob;