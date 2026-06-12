const Course = require("../models/Course");
const Assignment = require("../models/Assignment");
const Job = require("../models/Job");
const User = require("../models/User");

const getDashboardStats = async (req, res) => {
  try {
    const coursesCount = await Course.countDocuments();
    const assignmentsCount = await Assignment.countDocuments();
    const jobsCount = await Job.countDocuments();
    const usersCount = await User.countDocuments();

    res.status(200).json({
      courses: coursesCount,
      assignments: assignmentsCount,
      jobs: jobsCount,
      users: usersCount,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { getDashboardStats };