import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {

    try {

      await API.post("/auth/register", formData);

      alert("Registered Successfully");

      navigate("/");

    } catch (error) {

      alert("Registration Failed");

    }

  };

  return (

    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500">

      <div className="bg-white/20 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-96 border border-white/30">

        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Register
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Enter name"
          onChange={handleChange}
          className="w-full p-4 rounded-xl mb-4 bg-white/20 text-white placeholder-white outline-none border border-white/30"
        />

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
          onClick={handleRegister}
          className="w-full bg-white text-purple-700 font-bold p-4 rounded-xl hover:scale-105 transition"
        >
          Register
        </button>

      </div>

    </div>

  );

}

export default Register;