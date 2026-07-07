import { useEffect, useState } from "react";

import axios from "axios";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { motion } from "framer-motion";

function Analytics() {

  const [analytics, setAnalytics] = useState({
    completed: 0,
    pending: 0,
    productivityData: [],
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/analytics"
      );

      setAnalytics(res.data);

    } catch (err) {
      console.error(err);
    }
  };

  const pieData = [
    {
      name: "Completed",
      value: analytics.completed,
    },
    {
      name: "Pending",
      value: analytics.pending,
    },
  ];

  const COLORS = ["#22c55e", "#eab308"];

  return (
    <div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 mb-10"
      >

        <h1 className="text-4xl font-bold">
          Analytics
        </h1>

        <p className="text-gray-400 mt-2">
          Realtime productivity insights 📈
        </p>

      </motion.div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6"
        >

          <h2 className="text-2xl font-bold mb-6">
            Task Distribution
          </h2>

          <div className="h-[300px]">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={pieData}
                  dataKey="value"
                  outerRadius={100}
                  label
                >

                  {pieData.map((entry, index) => (

                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />

                  ))}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </motion.div>

        {/* Completion Stats */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col justify-center"
        >

          <div className="mb-8">

            <h3 className="text-gray-400 mb-2">
              Completed Tasks
            </h3>

            <p className="text-5xl font-bold text-green-400">
              {analytics.completed}
            </p>

          </div>

          <div>

            <h3 className="text-gray-400 mb-2">
              Pending Tasks
            </h3>

            <p className="text-5xl font-bold text-yellow-400">
              {analytics.pending}
            </p>

          </div>

        </motion.div>

      </div>

      {/* Weekly Productivity */}
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  whileHover={{ scale: 1.01 }}
  className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 h-[450px] mt-10"
>

  <div className="flex justify-between items-center mb-6">

    <div>
      <h2 className="text-2xl font-bold">
        Weekly Productivity
      </h2>

      <p className="text-gray-400 mt-1">
        Tasks created throughout the week
      </p>
    </div>

    <div className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-xl">
      Live Data
    </div>

  </div>

  <ResponsiveContainer width="100%" height="82%">

    <LineChart
      data={analytics.productivityData}
    >

      <XAxis
        dataKey="day"
        stroke="#aaa"
      />

      <YAxis stroke="#aaa" />

      <Tooltip
        contentStyle={{
          backgroundColor: "#111827",
          border: "1px solid #374151",
          borderRadius: "12px",
        }}
      />

      <Line
        type="monotone"
        dataKey="tasks"
        stroke="#3b82f6"
        strokeWidth={4}
        dot={{
          r: 6,
        }}
        activeDot={{
          r: 8,
        }}
      />

    </LineChart>

  </ResponsiveContainer>

</motion.div>

    </div>
  );
}

export default Analytics;