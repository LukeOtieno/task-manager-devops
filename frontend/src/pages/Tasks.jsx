import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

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

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);

      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>

      {/* Header */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">

        <div>
          <h1 className="text-4xl font-bold">
            Tasks
          </h1>

          <p className="text-gray-400 mt-2">
            Manage your productivity 🚀
          </p>
        </div>

      </div>

      {/* Add Task */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 p-6 rounded-2xl mb-10 flex flex-col md:flex-row gap-4">

        <input
          type="text"
          placeholder="Enter new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="flex-1 bg-gray-800/50 text-white p-4 rounded-xl outline-none"
        />

        <button
          onClick={addTask}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-4 rounded-xl font-semibold transition hover:scale-105"
        >
          Add Task
        </button>

      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div className="backdrop-blur-xl bg-white/5 p-6 rounded-2xl border border-white/10 shadow-xl">
          <h3 className="text-gray-400 mb-2">
            Total Tasks
          </h3>

          <p className="text-4xl font-bold">
            {tasks.length}
          </p>
        </div>

        <div className="backdrop-blur-xl bg-white/5 p-6 rounded-2xl border border-white/10 shadow-xl">
          <h3 className="text-gray-400 mb-2">
            Completed
          </h3>

          <p className="text-4xl font-bold text-green-400">
            {tasks.filter(task => task.completed).length}
          </p>
        </div>

        <div className="backdrop-blur-xl bg-white/5 p-6 rounded-2xl border border-white/10 shadow-xl">
          <h3 className="text-gray-400 mb-2">
            Pending
          </h3>

          <p className="text-4xl font-bold text-yellow-400">
            {tasks.filter(task => !task.completed).length}
          </p>
        </div>

      </div>

      {/* Empty State */}
      {tasks.length === 0 && (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-10 text-center text-gray-400">
          No tasks yet. Add your first task 🚀
        </div>
      )}

      {/* Task List */}
      <div className="space-y-5">

        {tasks.map((task) => (

          <motion.div
            key={task._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`backdrop-blur-xl bg-white/5 border p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all duration-300 hover:scale-[1.02] ${
              task.completed
                ? "border-green-500"
                : "border-white/10 hover:border-blue-500"
            }`}
          >

            <div>
              <h3
                className={`text-xl font-semibold ${
                  task.completed
                    ? "line-through text-gray-500"
                    : "text-white"
                }`}
              >
                {task.title}
              </h3>

              <p className="text-gray-400 mt-1">
                {task.completed ? "Completed" : "Pending"}
              </p>
            </div>

            <div className="flex gap-3">

              <button
                onClick={() =>
                  toggleComplete(task._id, task.completed)
                }
                className={`px-4 py-2 rounded-xl transition hover:scale-105 ${
                  task.completed
                    ? "bg-yellow-600 hover:bg-yellow-700"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button
                onClick={() => deleteTask(task._id)}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl transition hover:scale-105"
              >
                Delete
              </button>

            </div>

          </motion.div>

        ))}

      </div>

    </div>
  );
}

export default Tasks;