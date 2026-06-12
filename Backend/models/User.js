const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,

  role: {
    type: String,
    enum: ["student", "trainer", "admin"],
    default: "student",
  },
});

module.exports = mongoose.model("User", userSchema);