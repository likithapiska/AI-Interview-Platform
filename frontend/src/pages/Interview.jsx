import { useRef, useEffect, useState } from "react";
import jsPDF from "jspdf";
import API from "../services/api";

function Interview() {

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [interviewId, setInterviewId] = useState("");
  const [role, setRole] = useState("");

  const [score, setScore] = useState(null);
  const [feedback, setFeedback] = useState("");

  // TIMER
  const [timeLeft, setTimeLeft] = useState(300);

  // CAMERA
  const videoRef = useRef(null);

  // VOICE
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  const recognition = new SpeechRecognition();

  recognition.continuous = false;

  recognition.lang = "en-US";


  // CAMERA START
  useEffect(() => {

    startCamera();

  }, []);

  const startCamera = async () => {

    try {

      const stream =
        await navigator.mediaDevices.getUserMedia({
          video: true,
        });

      if (videoRef.current) {

        videoRef.current.srcObject = stream;

      }

    } catch (error) {

      console.log(error);

    }

  };


  // TIMER
  useEffect(() => {

    if (questions.length > 0 && timeLeft > 0) {

      const timer = setInterval(() => {

        setTimeLeft((prev) => prev - 1);

      }, 1000);

      return () => clearInterval(timer);

    }

    if (timeLeft === 0) {

      handleSubmit();

    }

  }, [timeLeft, questions]);


  // FETCH QUESTIONS
  const fetchQuestions = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await API.post(
        "/interview/start",
        {
          role,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setQuestions(res.data.questions);

      setInterviewId(res.data._id);

      setTimeLeft(300);

    } catch (error) {

      console.log(error);

      alert("Failed to fetch questions");

    }

  };


  // HANDLE ANSWERS
  const handleAnswerChange = (index, value) => {

    const updatedAnswers = [...answers];

    updatedAnswers[index] = value;

    setAnswers(updatedAnswers);

  };


  // VOICE INPUT
  const startVoice = (index) => {

    recognition.start();

    recognition.onresult = (event) => {

      const voiceText =
        event.results[0][0].transcript;

      handleAnswerChange(index, voiceText);

    };

  };


  // SUBMIT
  const handleSubmit = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await API.post(
        `/interview/submit/${interviewId}`,
        {
          answers,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setScore(res.data.score);

      setFeedback(res.data.feedback);

      alert("Interview Submitted Successfully");

    } catch (error) {

      console.log(error);

      alert("Submission Failed");

    }

  };


  // PDF DOWNLOAD
  const downloadPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(22);

    doc.text("AI Interview Report", 20, 20);

    doc.setFontSize(14);

    doc.text(`Role: ${role}`, 20, 40);

    doc.text(`Score: ${score}`, 20, 50);

    doc.text(`Feedback: ${feedback}`, 20, 60);

    let y = 80;

    questions.forEach((q, index) => {

      doc.text(`Q${index + 1}: ${q}`, 20, y);

      y += 10;

      const answer =
        answers[index] && answers[index].trim() !== ""
          ? answers[index]
          : "Not Attempted";

      doc.text(`Answer: ${answer}`, 20, y);

      y += 20;

    });

    doc.save("Interview_Report.pdf");

  };


  return (

    <div className="min-h-screen bg-gradient-to-r from-purple-700 via-pink-500 to-blue-500 p-10">

      <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-10 shadow-2xl border border-white/30 max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold text-white text-center mb-10">
          AI Interview
        </h1>


        {/* TIMER */}
        <div className="text-center text-white text-3xl font-bold mb-6">

          ⏳ Time Left:
          {" "}
          {Math.floor(timeLeft / 60)}:
          {(timeLeft % 60).toString().padStart(2, "0")}

        </div>


        {/* CAMERA */}
        <div className="flex justify-center mb-10">

          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-72 rounded-3xl border-4 border-white shadow-2xl"
          />

        </div>


        {/* ROLE */}
        <select
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-4 rounded-xl mb-6 bg-white text-black border border-white/30 outline-none"
        >

          <option value="">
            Select Role
          </option>

          <option value="Frontend Developer">
            Frontend Developer
          </option>

          <option value="Backend Developer">
            Backend Developer
          </option>

          <option value="MERN Stack Developer">
            MERN Stack Developer
          </option>

        </select>


        {/* GENERATE QUESTIONS */}
        <button
          onClick={fetchQuestions}
          className="w-full bg-white text-purple-700 font-bold py-4 rounded-2xl mb-10 hover:scale-105 transition"
        >
          Generate Questions
        </button>


        {/* QUESTIONS */}
        {questions.map((q, index) => (
          <div key={index} className="mb-8">

            <p className="text-white text-xl mb-3 font-semibold">
              {q}
            </p>

            <textarea
              rows="4"
              value={answers[index] || ""}
              placeholder="Type your answer..."
              onChange={(e) =>
                handleAnswerChange(index, e.target.value)
              }
              className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-white border border-white/30 outline-none"
            />

            {/* VOICE */}
            <button
              onClick={() => startVoice(index)}
              className="mt-3 bg-blue-500 text-white px-5 py-2 rounded-xl hover:scale-105 transition"
            >
              🎤 Speak
            </button>

            {/* WARNING */}
            {(!answers[index] || answers[index].trim() === "") && (
              <p className="text-yellow-300 mt-2 font-semibold">
                ⚠️ Please answer this question
              </p>
            )}

          </div>
        ))}


        {/* SUBMIT */}
        {questions.length > 0 && (
          <button
            onClick={handleSubmit}
            className="w-full bg-green-500 text-white font-bold py-4 rounded-2xl hover:scale-105 transition"
          >
            Submit Interview
          </button>
        )}


        {/* RESULT */}
        {score !== null && (

          <div className="mt-10 bg-white/20 backdrop-blur-lg p-8 rounded-3xl text-white shadow-2xl">

            <h2 className="text-4xl font-bold mb-6 text-center">
              Interview Result
            </h2>

            <p className="text-2xl mb-3 text-center">
              Score: {score}
            </p>

            <p className="text-xl mb-8 text-center">
              Feedback: {feedback}
            </p>


            {/* ANSWER REVIEW */}
            <div className="space-y-6">

              {questions.map((q, index) => {

                const userAnswer =
                  answers[index] || "Not Attempted";

                const weakAnswer =
                  !answers[index] ||
                  answers[index].trim().split(" ").length < 8;

                return (

                  <div
                    key={index}
                    className="bg-white/10 p-6 rounded-2xl"
                  >

                    <h3 className="text-2xl font-bold mb-3">
                      {q}
                    </h3>

                    <p className="mb-3">
                      <span className="font-bold">
                        Your Answer:
                      </span>
                      {" "}
                      {userAnswer}
                    </p>

                    {weakAnswer && (

                      <div className="bg-red-500/20 p-4 rounded-xl border border-red-300">

                        <p className="font-bold text-red-200 mb-2">
                          Suggested Answer:
                        </p>

                        <p>
  {q === "Explain React lifecycle" &&
    "React lifecycle methods are mounting, updating and unmounting phases in class components."}

  {q === "What is Virtual DOM?" &&
    "Virtual DOM is a lightweight copy of the real DOM used by React for efficient updates."}

  {q === "Difference between var let const" &&
    "var is function scoped, let and const are block scoped. const cannot be reassigned."}

  {q === "Explain CSS specificity" &&
    "CSS specificity decides which CSS rule is applied based on selector priority."}

  {q === "What is React Hooks?" &&
    "Hooks allow functional components to use state and lifecycle features."}

  {q === "What is JWT?" &&
    "JWT is a token-based authentication method used for secure communication."}

  {q === "Explain Node.js event loop" &&
    "Event loop handles asynchronous operations in Node.js."}

  {q === "What is Express.js?" &&
    "Express.js is a backend framework for Node.js used to build APIs."}

  {q === "Difference between SQL and MongoDB" &&
    "SQL is relational database while MongoDB is NoSQL document database."}

  {q === "Explain middleware" &&
    "Middleware functions run between request and response cycle in Express."}
</p>

                      </div>

                    )}

                  </div>

                );

              })}

            </div>


            {/* PDF BUTTON */}
            <div className="text-center mt-8">

              <button
                onClick={downloadPDF}
                className="bg-yellow-400 text-black font-bold px-6 py-3 rounded-2xl hover:scale-105 transition"
              >
                📄 Download PDF Report
              </button>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

export default Interview;