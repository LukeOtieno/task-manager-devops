import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Routes, Route, Link, useLocation } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/protectedroute";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  // Fetch tasks from backend
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Add task
  const addTask = async () => {
    if (!newTask.trim()) return;

    try {
      await axios.post("http://localhost:5000/tasks", {
        title: newTask,
      });

      setNewTask("");
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white flex">

      {/* Sidebar */}
      <nav className="space-y-4">

  <Link
    to="/"
    className="block hover:bg-gray-800 p-3 rounded-xl transition"
  >
    Dashboard
  </Link>

  <Link
    to="/tasks"
    className="block hover:bg-gray-800 p-3 rounded-xl transition"
  >
    Tasks
  </Link>

  <Link
    to="/analytics"
    className="block hover:bg-gray-800 p-3 rounded-xl transition"
  >
    Analytics
  </Link>

  <Link
    to="/settings"
    className="block hover:bg-gray-800 p-3 rounded-xl transition"
  >
    Settings
  </Link>

</nav>

      {/* Main */}
      <main className="flex-1 p-4 md:p-10">
  <Routes>

  {/* Public Routes */}
  <Route path="/" element={<Signup />} />
  <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<Signup />} />

  {/* Protected Routes */}
  <Route
    path="/dashboard"
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    }
  />

  <Route
    path="/tasks"
    element={
      <ProtectedRoute>
        <Tasks />
      </ProtectedRoute>
    }
  />

  <Route
    path="/analytics"
    element={
      <ProtectedRoute>
        <Analytics />
      </ProtectedRoute>
    }
  />

  <Route
    path="/settings"
    element={
      <ProtectedRoute>
        <Settings />
      </ProtectedRoute>
    }
  />

</Routes> 

      </main>
    </div>
  );
}

// Toggle completion
const toggleComplete = async (id, completed) => {
  try {
    await axios.put(`http://localhost:5000/tasks/${id}`, {
      completed: !completed,
    });

    fetchTasks();
  } catch (err) {
    console.error(err);
  }
};

// Delete task
const deleteTask = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/tasks/${id}`);

    fetchTasks();
  } catch (err) {
    console.error(err);
  }
};

export default App;