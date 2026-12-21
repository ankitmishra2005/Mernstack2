const mongoose = require("mongoose");
const Workout = require("../models/Workout");

exports.getWorkouts = async (req, res, next) => {
  try {
    const workouts = await Workout.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: workouts.length,
      data: workouts
    });
  } catch (error) {
    next(error);
  }
};

exports.createWorkout = async (req, res, next) => {
  try {
    const { title, load, reps } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Exercise title is required."
      });
    }

    if (load === undefined || load === "" || !Number.isFinite(Number(load)) || Number(load) < 0) {
      return res.status(400).json({
        success: false,
        message: "Load must be a valid number greater than or equal to 0."
      });
    }

    if (reps === undefined || reps === "" || !Number.isInteger(Number(reps)) || Number(reps) < 1) {
      return res.status(400).json({
        success: false,
        message: "Reps must be a whole number greater than 0."
      });
    }

    const workout = await Workout.create({
      title: title.trim(),
      load: Number(load),
      reps: Number(reps)
    });

    res.status(201).json({
      success: true,
      message: "Workout added successfully.",
      data: workout
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteWorkout = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid workout ID."
      });
    }

    const workout = await Workout.findByIdAndDelete(id);

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: "Workout not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Workout deleted successfully.",
      data: workout
    });
  } catch (error) {
    next(error);
  }
};
