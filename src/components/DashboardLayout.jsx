import { Outlet, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { Authcontext } from "../context/Authcontext";

function DashboardLayout() {
  const navigate = useNavigate();

  const { user } = useContext(Authcontext);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex pt-24">
      {/* SIDEBAR */}
      <div className="w-72 bg-slate-900 border-r border-slate-800 p-6 flex flex-col">
        {/* LOGO */}
        <div>
          <h1 className="text-3xl font-black text-blue-500">CareerAI</h1>

          <p className="text-slate-400 mt-2">AI Career Platform</p>
        </div>

        {/* PROFILE */}
        <div className="mt-10 bg-slate-950 border border-slate-800 rounded-3xl p-5">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-2xl font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <h2 className="mt-4 text-xl font-bold">{user?.name}</h2>

          <p className="text-slate-400 text-sm mt-1">{user?.email}</p>
        </div>

        {/* NAVIGATION */}
        <div className="mt-10 flex flex-col gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-left px-5 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 transition font-medium"
          >
            Overview
          </button>

          <button
            onClick={() => navigate("/dashboard/applied-jobs")}
            className="text-left px-5 py-4 rounded-2xl hover:bg-slate-800 transition text-slate-300"
          >
            Applied Jobs
          </button>

          <button onClick={() => navigate("/dashboard/resume-builder")} className="text-left px-5 py-4 rounded-2xl hover:bg-slate-800 transition text-slate-300">
            Resume Builder
          </button>

          <button
            onClick={() => navigate("/dashboard/resume-analysis")}
            className="text-left px-5 py-4 rounded-2xl hover:bg-slate-800 transition text-slate-300"
          >
            AI Resume Analyzer
          </button>


       
          <button
            onClick={() => navigate("/dashboard/saved-jobs")}
            className="text-left px-5 py-4 rounded-2xl hover:bg-slate-800 transition text-slate-300"
          >
            Saved Jobs
          </button>
          <button
            onClick={() => navigate("/dashboard/resume-upload")}
            className="text-left px-5 py-4 rounded-2xl hover:bg-slate-800 transition text-slate-300"
          >
            Resume Upload
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-10 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardLayout;
