import { useState } from "react";
import Button from "./Button";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API_URL from "../config/api";

function JobCard({ job, isApplied, isSaved, setAppliedJobs, setSavedJobs }) {
  const navigate = useNavigate();

  // apply to job
  const handleApply = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first to apply 🚀");

        navigate("/login");

        return;
      }
      console.log(job);

      await axios.post(
        `${API_URL}/api/applications/apply`,

        {
          jobId: job._id
        },

        {
          headers: {
            authorization: token
          }
        }
      );
      alert("Applied Successfully 🚀");
      setAppliedJobs((prev) => [...prev, job._id.toString()]);
    } catch (error) {
      console.log(error);

      console.log(error);
      alert("Application Failed");
    }
    console.log(isApplied);
  };
  const handleSaveJob = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");

        navigate("/login");

        return;
      }

      await axios.post(
        `${API_URL}/api/saved-jobs/save`,

        {
          jobId: job._id
        },

        {
          headers: {
            authorization: token
          }
        }
      );
      alert("Job Saved 🚀");
      setSavedJobs((prev) => [...prev, job._id.toString()]);
    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message);
    }
  };
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition duration-300 h-full flex flex-col">
      {/* TOP CONTENT */}
      <div className="flex-1">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-xl font-bold leading-snug min-h-[64px]">
            {job.role}
          </h1>

          <span className="bg-blue-600/20 text-blue-400 px-4 py-2 rounded-xl text-sm whitespace-nowrap">
            {job.type}
          </span>
        </div>

        <p className="text-slate-400 mt-4 text-lg">{job.company}</p>

        <p className="text-slate-500 mt-2">{job.location}</p>

        <h2 className="text-xl font-bold mt-6">{job.salary}</h2>
      </div>
      <div className="flex justify-end mb-5">
        <button
          onClick={handleSaveJob}
          className={`

      px-5 py-2 rounded-xl
      transition duration-300
      font-medium

      ${
        isSaved
          ? "bg-pink-500/20 text-pink-400"
          : "bg-slate-800 text-slate-300 hover:bg-slate-700"
      }

    `}
        >
          {isSaved ? "Saved ❤️" : "Save 🤍"}
        </button>
      </div>

          <button
        onClick={() => navigate(`/dashboard/interview-prep/${job._id}`)}
        className="bg-cyan-500   hover:bg-cyan-600  py-4 rounded-xl  text-white font-semibold"
      >
        Prepare Interview
      </button>

      {isApplied ? (
        <button className="w-full  bg-green-500/20 text-green-400 py-4 rounded-2xl font-semibold cursor-not-allowed">
          Applied ✅
        </button>
      ) : (
        <Button onClick={handleApply} title="Apply Now" />
      )}
  
    </div>
  );
}

export default JobCard;
