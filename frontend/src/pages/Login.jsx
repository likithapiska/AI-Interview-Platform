import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {

    try {

      const res = await API.post("/auth/login", formData);

      localStorage.setItem("token", res.data.token);

      navigate("/dashboard");

    } catch (error) {

      alert("Login Failed");

    }

  };

  return (

    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500">

      <div className="bg-white/20 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-96 border border-white/30">

        <h1 className="text-4xl font-bold text-white text-center mb-8">
          AI Interview
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          onChange={handleChange}
          className="w-full p-4 rounded-xl mb-4 bg-white/20 text-white placeholder-white outline-none border border-white/30"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          onChange={handleChange}
          className="w-full p-4 rounded-xl mb-6 bg-white/20 text-white placeholder-white outline-none border border-white/30"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-white text-purple-700 font-bold p-4 rounded-xl hover:scale-105 transition"
        >
          Login
        </button>

      </div>

    </div>

  );

}

export default Login;