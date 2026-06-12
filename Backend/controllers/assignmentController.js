const Assignment = require("../models/Assignment");

// Get Assignments
const getAssignments = async (req, res) => {
  try {
    const assignments =
      await Assignment.find();

    res.status(200).json(assignments);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// Add Assignment
const addAssignment = async (req, res) => {
  try {

    const assignment =
      await Assignment.create(req.body);

    res.status(201).json({
      message:
        "Assignment Added Successfully",
      assignment,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  getAssignments,
  addAssignment,
};