const Course = require("../models/Course");

// Get All Courses
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find();

    res.status(200).json(courses);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// Add Course
const addCourse = async (req, res) => {
  try {

    const course =
      await Course.create(req.body);

    res.status(201).json({
      message: "Course Added Successfully",
      course,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  getCourses,
  addCourse,
};