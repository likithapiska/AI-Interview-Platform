import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {

  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalInterviews: 0,
    highestScore: 0,
    averageScore: 0,
    interviews: [],
  });

  // FETCH STATS
  useEffect(() => {

    fetchStats();

  }, []);

  const fetchStats = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await API.get(
        "/interview/stats",
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setStats(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  // LOGOUT
  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  return (

    <div className="min-h-screen bg-gradient-to-r from-purple-700 via-pink-500 to-blue-500 p-10">

      {/* NAVBAR */}
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl p-5 flex justify-between items-center shadow-2xl mb-10">

        <div>

          <h1 className="text-3xl font-bold text-white">
            AI Interview Dashboard
          </h1>

          <p className="text-white/80">
            Welcome back 👋
          </p>

        </div>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-2xl font-bold transition"
        >
          Logout
        </button>

      </div>


      {/* HERO */}
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl p-10 shadow-2xl text-center mb-10">

        <h2 className="text-5xl font-bold text-white mb-6">
          Crack Your Dream Job 🚀
        </h2>

        <p className="text-white text-xl max-w-3xl mx-auto leading-relaxed">
          Practice AI-powered mock interviews with scoring,
          webcam, voice interview and smart feedback.
        </p>

        <button
          onClick={() => navigate("/interview")}
          className="mt-8 bg-white text-purple-700 font-bold px-10 py-4 rounded-2xl hover:scale-105 transition text-xl"
        >
          Start Interview
        </button>

      </div>


      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-8 mb-10">

        <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl p-8 text-center shadow-2xl">

          <h3 className="text-white text-2xl font-bold mb-3">
            Total Attempts
          </h3>

          <p className="text-5xl text-yellow-300 font-bold">
            {stats.totalInterviews}
          </p>

        </div>


        <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl p-8 text-center shadow-2xl">

          <h3 className="text-white text-2xl font-bold mb-3">
            Highest Score
          </h3>

          <p className="text-5xl text-green-300 font-bold">
            {stats.highestScore}%
          </p>

        </div>


        <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl p-8 text-center shadow-2xl">

          <h3 className="text-white text-2xl font-bold mb-3">
            Average Score
          </h3>

          <p className="text-5xl text-pink-300 font-bold">
            {stats.averageScore}%
          </p>

        </div>

      </div>


      {/* RECENT INTERVIEWS */}
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl p-8 shadow-2xl">

        <h2 className="text-3xl font-bold text-white mb-6">
          Recent Interviews
        </h2>

        {stats.interviews.length === 0 ? (

          <p className="text-white/80">
            No interviews attempted yet.
          </p>

        ) : (

          <div className="space-y-4">

            {stats.interviews.map((item, index) => (

              <div
                key={index}
                className="bg-white/10 p-5 rounded-2xl flex justify-between items-center"
              >

                <div>

                  <h3 className="text-white text-xl font-bold">
                    {item.role}
                  </h3>

                  <p className="text-white/70">
                    Interview Attempt
                  </p>

                </div>

                <div className="text-3xl font-bold text-yellow-300">

                  {item.score}%

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}

export default Dashboard;