import axios from "axios";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import html2pdf from "html2pdf.js";
import API_URL from "../config/api";
const ResumePreview = () => {
  const [loading, setLoading] = useState(true);

  const [resume, setResume] = useState(null);

  const fetchResume = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        `${API_URL}/api/resume-builder/get`,
        {
          headers: {
            authorization: token,
          },
        }
      );

      setResume(data.resumeBuilder);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResume();
  }, []);

//   download resume pdf the resume 
const downloadPDF = () => {
  const element = document.getElementById("resume");

  const options = {
    margin: 0.5,
    filename: "Resume.pdf",
    image: {
      type: "jpeg",
      quality: 1,
    },
    html2canvas: {
      scale: 2,
    },
    jsPDF: {
      unit: "in",
      format: "a4",
      orientation: "portrait",
    },
  };

  html2pdf().set(options).from(element).save();
};

  if (loading) {
  return (
    <div className="flex justify-center items-center h-[70vh]">
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

return (


  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="max-w-5xl mx-auto"
  >
    <div className="flex justify-end mb-6">
  <button
    onClick={downloadPDF}
    className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-3 rounded-2xl text-white font-semibold"
  >
    Download PDF
  </button>
</div>
<div
  id="resume"
  className="bg-white text-black rounded-3xl overflow-hidden shadow-2xl"
>
    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-10">

  <h1 className="text-5xl font-black">
    {resume?.personalInfo?.fullName}
  </h1>

  

  <div className="flex flex-wrap gap-6 mt-6 text-sm">

    <span>
      {resume?.personalInfo?.email}
    </span>

    <span>
      {resume?.personalInfo?.phone}
    </span>

    <span>
      {resume?.personalInfo?.location}
    </span>

  </div>

</div>
<div className="p-10 space-y-10">
    <div>

  <h2 className="text-2xl font-bold border-b pb-2">
    Skills
  </h2>

  <div className="flex flex-wrap gap-3 mt-4">

    {resume?.skills?.map((skill, index) => (
      <span
        key={index}
        className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full"
      >
        {skill}
      </span>
    ))}

  </div>

</div>
{/* eduction */}
<div>

  <h2 className="text-2xl font-bold border-b pb-2">
    Education
  </h2>

  <div className="mt-4 space-y-4">

    {resume?.education?.map((edu, index) => (
      <div key={index}>

        <h3 className="font-bold text-lg">
          {edu.degree}
        </h3>

        <p>
          {edu.college}
        </p>

        <p className="text-gray-500">
          {edu.year}
        </p>

      </div>
    ))}

  </div>

</div>
{/* projects */}
<div>

  <h2 className="text-2xl font-bold border-b pb-2">
    Projects
  </h2>

  <div className="mt-4 space-y-6">

    {resume?.projects?.map((project, index) => (
      <div key={index}>

        <h3 className="font-bold text-xl">
          {project.name}
        </h3>

        <p className="mt-2">
          {project.description}
        </p>

        <p className="text-blue-600 mt-2">
          {project.techStack}
        </p>

      </div>
    ))}

  </div>

</div>
{/* experience */}
<div>

  <h2 className="text-2xl font-bold border-b pb-2">
    Experience
  </h2>

  <div className="mt-4 space-y-6">

    {resume?.experience?.map((exp, index) => (
      <div key={index}>

        <h3 className="font-bold text-xl">
          {exp.role}
        </h3>

        <p>
          {exp.company}
        </p>

        <p className="text-gray-500">
          {exp.duration}
        </p>

        <p className="mt-2">
          {exp.description}
        </p>

      </div>
    ))}

  </div>

</div>
</div>
</div>
</motion.div>
);
};

export default ResumePreview;
