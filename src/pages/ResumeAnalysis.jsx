import axios from "axios";
import API_URL from "../config/api";
import { useEffect, useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";
const ResumeAnalysis = () => {
  const [loading, setLoading] = useState(true);

  const [analysis, setAnalysis] = useState(null);

  const fetchAnalysis = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        `${API_URL}/api/ai/analyze-resume`,

        {
          headers: {
            authorization: token
          }
        }
      );

      setAnalysis(data.analysis);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalysis();
  }, []);

  if (loading) {
  return (
    <div className="flex justify-center items-center h-[70vh]">
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* ATS SCORE */}
    <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-8 shadow-2xl flex flex-col items-center justify-center">

  <h2 className="text-3xl font-bold mb-8">

    ATS Score

  </h2>

  <div className="w-44 h-44">

    <CircularProgressbar

      value={parseInt(analysis?.atsScore)}

      text={`${analysis?.atsScore}`}

      styles={buildStyles({

        textColor: "#fff",

        pathColor: "#fff",

        trailColor: "rgba(255,255,255,0.2)",

      })}

    />

  </div>

</div>

      {/* STRENGTHS */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-green-400">Strengths</h2>

        <div className="space-y-4">
          {analysis?.strengths?.map((item, index) => (
            <div key={index} className="bg-slate-800 rounded-2xl p-4">
              

  {item.comment || item}

            </div>
          ))}
        </div>
      </div>

      {/* WEAKNESSES */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-red-400">Weaknesses</h2>

        <div className="space-y-4">
          {analysis?.weaknesses?.map((item, index) => (
            <div key={index} className="bg-slate-800 rounded-2xl p-4">
                 {item.comment || item}
            </div>
          ))}
        </div>
      </div>

      {/* MISSING SKILLS */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-yellow-400">
          Missing Skills
        </h2>

        <div className="flex flex-wrap gap-4">
          {analysis?.missingSkills?.map((skill, index) => (
            <div
              key={index}
              className="bg-yellow-500/20 text-yellow-300 px-5 py-3 rounded-2xl"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* IMPROVEMENTS */}
      <div className="lg:col-span-2 bg-slate-900/70 border border-slate-800 rounded-3xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-cyan-400">Improvements</h2>

        <div className="space-y-4">
          {analysis?.improvements?.map((item, index) => (
            <div key={index} className="bg-slate-800 rounded-2xl p-4">
               {item.comment || item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResumeAnalysis;
