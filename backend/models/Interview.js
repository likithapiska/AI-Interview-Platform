const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  role: String,

  questions: [String],

  score: {
    type: Number,
    default: 0
  },

  feedback: String

}, { timestamps: true });

module.exports = mongoose.model("Interview", interviewSchema);