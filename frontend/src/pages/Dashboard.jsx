import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function Dashboard() {

  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    recentTasks: [],
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5000/stats"
      );

      setStats(res.data);

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 mb-10"
      >

        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          Realtime productivity overview 🚀
        </p>

      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <h3 className="text-gray-400 mb-2">
            Total Tasks
          </h3>

          <p className="text-5xl font-bold text-blue-400">
            {stats.totalTasks}
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <h3 className="text-gray-400 mb-2">
            Completed
          </h3>

          <p className="text-5xl font-bold text-green-400">
            {stats.completedTasks}
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <h3 className="text-gray-400 mb-2">
            Pending
          </h3>

          <p className="text-5xl font-bold text-yellow-400">
            {stats.pendingTasks}
          </p>
        </motion.div>

      </div>

      {/* Recent Tasks */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6"
      >

        <h2 className="text-2xl font-bold mb-6">
          Recent Tasks
        </h2>

        <div className="space-y-4">

          {stats.recentTasks.map((task) => (

            <div
              key={task._id}
              className="bg-white/5 p-4 rounded-xl flex justify-between"
            >

              <span>{task.title}</span>

              <span
                className={
                  task.completed
                    ? "text-green-400"
                    : "text-yellow-400"
                }
              >
                {task.completed
                  ? "Completed"
                  : "Pending"}
              </span>

            </div>

          ))}

        </div>

      </motion.div>

    </div>
  );
}

export default Dashboard;