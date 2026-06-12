const express = require("express");
const router = express.Router();

const adminAuth = require("../middleware/admin-authMiddleware");

const {
  getUsers,
  deleteUser,
  getAllCourses,
  deleteCourse
} = require("../controllers/admin-controller");

// USERS
router.get("/users", adminAuth, getUsers);
router.delete("/users/:id", adminAuth, deleteUser);

// COURSES
router.get("/courses", adminAuth, getAllCourses);
router.delete("/courses/:id", adminAuth, deleteCourse);

module.exports = router;