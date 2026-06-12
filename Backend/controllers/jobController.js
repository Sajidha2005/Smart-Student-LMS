const Job = require("../models/Job");

// Get Jobs
const getJobs = async (req, res) => {
  try {

    const jobs = await Job.find();

    res.status(200).json(jobs);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// Add Job
const addJob = async (req, res) => {
  try {

    const job =
      await Job.create(req.body);

    res.status(201).json({
      message: "Job Added Successfully",
      job,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  getJobs,
  addJob,
};