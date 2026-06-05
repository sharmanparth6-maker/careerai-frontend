import { useContext, useState, useEffect } from "react";
import { Authcontext } from "../context/Authcontext";
import axios from "axios";
import { motion } from "framer-motion";
import API_URL from "../config/api";
// import CountUp from "react-countup";

function DashboardHome() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(Authcontext);

  const fetchOverview = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        `${API_URL}/api/dashboard/overview`,
        {
          headers: {
            authorization: token,
          },
        }
      );

      setOverview(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[32px] p-10 bg-gradient-to-r from-blue-600/20 via-cyan-500/10 to-indigo-600/20 border border-slate-800"
      >
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>

        <div className="absolute -bottom-20 left-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl"></div>

        <h1 className="text-5xl font-black">
          Welcome Back,
          <span className="text-blue-500"> {user?.name}</span> 👋
        </h1>

        <p className="text-slate-300 text-lg mt-5 max-w-3xl leading-8">
          Your AI-powered career assistant is helping you optimize your resume,
          prepare for interviews and discover better opportunities.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.02 }}
          className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-[32px] p-8"
        >
          <p className="text-slate-400 text-lg">Saved Jobs</p>

         <h1 className="text-6xl font-black mt-5 text-blue-500">
  {overview?.savedJobs || 0}</h1>

          <p className="text-slate-400 mt-4">
            Opportunities bookmarked for later.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.02 }}
          className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-[32px] p-8"
        >
          <p className="text-slate-400 text-lg">Resume Score</p>

          <div className="flex items-center justify-center mt-6">
            <div className="relative w-40 h-40">
              <svg className="w-40 h-40 rotate-[-90deg]">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#1e293b"
                  strokeWidth="10"
                  fill="none"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#3b82f6"
                  strokeWidth="10"
                  fill="none"
                  strokeDasharray={440}
                  strokeDashoffset={440 - ((overview?.atsScore || 0) / 100) * 440}
                  strokeLinecap="round"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-blue-500">
                  {overview?.atsScore || 0}%
                </span>

                <span className="text-xs text-slate-400 mt-1">ATS Score</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl font-bold text-white mb-6">Saved Jobs</h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {overview?.savedJobsPreview?.map((item) => (
            <motion.div
              whileHover={{ y: -8 }}
              key={item._id}
              className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-[32px] p-6"
            >
              <h3 className="text-2xl font-bold text-white mb-3">
                {item.job?.title}
              </h3>

              <p className="text-slate-400 mb-2">{item.job?.company}</p>
              <p className="text-slate-500 mb-5">{item.job?.location}</p>

              <div className="flex justify-between items-center">
                <span className="text-cyan-400 font-bold">
                  ₹ {item.job?.salary}
                </span>

                <button className="bg-gradient-to-r from-blue-500 to-cyan-500 px-5 py-2 rounded-xl text-white font-semibold">
                  Apply
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-10"
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">Recent Activity</h2>
          <div className="text-slate-400 text-sm">Latest user actions</div>
        </div>

        <div className="relative border-l border-slate-700 ml-4 space-y-8">
          {overview?.recentActivity?.map((activity, index) => (
            <div key={index} className="relative pl-10">
              <div
                className={`absolute -left-[14px] top-1 w-7 h-7 rounded-full flex items-center justify-center shadow-lg ${
                  activity.type === "application"
                    ? "bg-green-500"
                    : "bg-yellow-500"
                }`}
              >
                {activity.type === "application" ? "🚀" : "⭐"}
              </div>

              <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white text-lg font-semibold">
                      {activity.text}
                    </p>

                    <p className="text-slate-400 text-sm mt-1">
                      {activity.type === "application"
                        ? "Job Application"
                        : "Saved Job"}
                    </p>
                  </div>

                  <div className="text-slate-500 text-sm">
                    {new Date(activity.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default DashboardHome;
