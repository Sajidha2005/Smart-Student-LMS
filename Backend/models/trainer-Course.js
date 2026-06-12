const mongoose = require("mongoose");

const trainerCourseSchema = new mongoose.Schema(
  {
    title: String,
    instructor: String,
    duration: String,
    description: String,

    trainerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("TrainerCourse", trainerCourseSchema);