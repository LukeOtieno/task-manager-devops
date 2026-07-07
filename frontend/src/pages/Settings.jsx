import { motion } from "framer-motion";

function Settings() {
  return (
    <div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 mb-10"
      >
        <h1 className="text-4xl font-bold">
          Settings
        </h1>

        <p className="text-gray-400 mt-2">
          Customize your experience ⚙️
        </p>
      </motion.div>

      {/* Settings Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <h2 className="text-2xl font-bold mb-4">
            Appearance
          </h2>

          <button className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl transition">
            Toggle Theme
          </button>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <h2 className="text-2xl font-bold mb-4">
            Notifications
          </h2>

          <button className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl transition">
            Enable Alerts
          </button>
        </motion.div>

      </div>

    </div>
  );
}

export default Settings;