const express = require("express");
const router = express.Router();

const trainerAuth = require("../middleware/trainer-authMiddleware");

const {
  trainerCreateCourse,
  trainerGetCourses,
  trainerDeleteCourse
} = require("../controllers/trainer-courseController");

// CREATE
router.post("/courses", trainerAuth, trainerCreateCourse);

// GET
router.get("/courses", trainerAuth, trainerGetCourses);

// DELETE
router.delete("/courses/:id", trainerAuth, trainerDeleteCourse);

module.exports = router;