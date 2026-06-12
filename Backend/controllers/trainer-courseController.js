const TrainerCourse = require("../models/trainer-Course");

// CREATE
const trainerCreateCourse = async (req, res) => {
  try {
    const course = await TrainerCourse.create({
      ...req.body,
      trainerId: req.user.id
    });

    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET
const trainerGetCourses = async (req, res) => {
  try {
    const courses = await TrainerCourse.find({
      trainerId: req.user.id
    });

    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
const trainerDeleteCourse = async (req, res) => {
  try {
    await TrainerCourse.findByIdAndDelete(req.params.id);
    res.json({ message: "Trainer course deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  trainerCreateCourse,
  trainerGetCourses,
  trainerDeleteCourse
};