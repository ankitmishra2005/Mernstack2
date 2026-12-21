const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Exercise title is required."],
      trim: true,
      minlength: [1, "Exercise title cannot be empty."],
      maxlength: [100, "Exercise title cannot exceed 100 characters."]
    },
    load: {
      type: Number,
      required: [true, "Load is required."],
      min: [0, "Load cannot be negative."]
    },
    reps: {
      type: Number,
      required: [true, "Reps are required."],
      min: [1, "Reps must be at least 1."],
      validate: {
        validator: Number.isInteger,
        message: "Reps must be a whole number."
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Workout", workoutSchema);
