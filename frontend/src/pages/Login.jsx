import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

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

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/login",
        formData
      );

      // Save token
      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      navigate("/Dashboard");

    } catch (err) {

      alert("Invalid credentials");

      console.error(err);

    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 flex justify-center items-center p-6">

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 w-full max-w-md"
      >

        <h1 className="text-4xl font-bold text-white mb-3">
          Welcome Back 👋
        </h1>

        <p className="text-gray-400 mb-8">
          Login to continue
        </p>

        <div className="space-y-5">

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 text-white p-4 rounded-xl outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 text-white p-4 rounded-xl outline-none"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition py-4 rounded-xl font-semibold"
          >
            Login
          </button>

        </div>

        <p className="text-gray-400 mt-6 text-center">

          Don’t have an account?{" "}

          <Link
            to="/signup"
            className="text-blue-400"
          >
            Sign Up
          </Link>

        </p>

      </motion.form>

    </div>
  );
}

export default Login;