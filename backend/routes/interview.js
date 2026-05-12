const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const Interview = require("../models/Interview");


// START INTERVIEW
router.post("/start", authMiddleware, async (req, res) => {

  try {

    const { role } = req.body;

    let questions = [];

    // FRONTEND
    if (role === "Frontend Developer") {

      questions = [
        "Explain React lifecycle",
        "What is Virtual DOM?",
        "Difference between var let const",
        "Explain CSS specificity",
        "What is React Hooks?"
      ];

    }

    // BACKEND
    else if (role === "Backend Developer") {

      questions = [
        "What is JWT?",
        "Explain Node.js event loop",
        "What is Express.js?",
        "Difference between SQL and MongoDB",
        "Explain middleware"
      ];

    }

    // MERN
    else if (role === "MERN Stack Developer") {

      questions = [
        "Explain MERN Stack",
        "What is MongoDB?",
        "Explain React state",
        "What is Express middleware?",
        "What is JWT Authentication?"
      ];

    }

    // SAVE INTERVIEW
    const interview = await Interview.create({

      user: req.user.id,

      role,

      questions,

      answers: [],

      score: 0,

      feedback: "",

    });

    res.json(interview);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

});


// SUBMIT INTERVIEW
router.post(
  "/submit/:id",
  authMiddleware,
  async (req, res) => {

    try {

      const { answers } = req.body;

      const interview = await Interview.findById(
        req.params.id
      );

      if (!interview) {

        return res.status(404).json({
          message: "Interview not found",
        });

      }

      // SAVE ANSWERS
      interview.answers = answers;

      // SCORE CALCULATION
      let score = 0;

      answers.forEach((answer) => {

        if (
          answer &&
          answer.trim().split(" ").length > 5
        ) {

          score += 20;

        }

      });

      interview.score = score;

      // FEEDBACK
      let feedback = "";

      if (score >= 80) {

        feedback =
          "Excellent performance. You are interview ready.";

      } else if (score >= 50) {

        feedback =
          "Good attempt. Improve technical explanations.";

      } else {

        feedback =
          "Need more practice and detailed answers.";

      }

      interview.feedback = feedback;

      await interview.save();

      res.json({

        score,

        feedback,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Server Error",
      });

    }

  }
);


// DASHBOARD STATS
router.get(
  "/stats",
  authMiddleware,
  async (req, res) => {

    try {

      const interviews = await Interview.find({

        user: req.user.id,

      });

      const totalInterviews =
        interviews.length;

      const highestScore =
        interviews.length > 0
          ? Math.max(
              ...interviews.map(
                (i) => i.score
              )
            )
          : 0;

      const averageScore =
        interviews.length > 0
          ? (
              interviews.reduce(
                (acc, curr) =>
                  acc + curr.score,
                0
              ) / interviews.length
            ).toFixed(1)
          : 0;

      res.json({

        totalInterviews,

        highestScore,

        averageScore,

        interviews,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Server Error",
      });

    }

  }
);

module.exports = router;