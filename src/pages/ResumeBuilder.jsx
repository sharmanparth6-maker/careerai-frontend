import axios from "axios";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import API_URL from "../config/api";
const ResumeBuilder = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [step, setStep] = useState(1);
const navigate = useNavigate()
  const [formData, setFormData] = useState({
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      github: "",
    },

    education: [
      {
        college: "",
        degree: "",
        year: "",
      },
    ],

    skills: [],

    projects: [
      {
        name: "",
        description: "",
        techStack: "",
      },
    ],

    experience: [
      {
        company: "",
        role: "",
        duration: "",
        description: "",
      },
    ],
  });

  const [skillInput, setSkillInput] = useState("");

  const progress = (step / 5) * 100;

  // FETCH SAVED RESUME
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

      if (
        data.resumeBuilder &&
        Object.keys(data.resumeBuilder).length > 0
      ) {
        setFormData(data.resumeBuilder);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResume();
  }, []);

  // SAVE RESUME
  const saveResume = async () => {
    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      await axios.post(
        `${API_URL}/api/resume-builder/save`,
        formData,
        {
          headers: {
            authorization: token,
          },
        }
      );

      alert("Resume Saved Successfully");
    } catch (error) {
      console.log(error);
      alert("Failed To Save Resume");
    } finally {
      setSaving(false);
    }
  };

  // PERSONAL INFO HANDLER
  const handlePersonalInfoChange = (e) => {
    setFormData({
      ...formData,
      personalInfo: {
        ...formData.personalInfo,
        [e.target.name]: e.target.value,
      },
    });
  };

  // EDUCATION HANDLER
  const handleEducationChange = (
    index,
    field,
    value
  ) => {
    const updatedEducation = [
      ...formData.education,
    ];

    updatedEducation[index][field] = value;

    setFormData({
      ...formData,
      education: updatedEducation,
    });
  };

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [
        ...formData.education,
        {
          college: "",
          degree: "",
          year: "",
        },
      ],
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* HERO */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900/70 border border-slate-800 rounded-[32px] p-8 mb-8 backdrop-blur-xl"
      >
        <h1 className="text-4xl font-black text-white">
          Resume Builder
        </h1>

        <p className="text-slate-400 mt-3">
          Create and manage your professional resume.
        </p>

        {/* PROGRESS */}
        <div className="mt-8">
          <div className="flex justify-between text-sm text-slate-400 mb-2">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>

          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${progress}%`,
              }}
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
            />
          </div>
        </div>
      </motion.div>

      {/* STEP 1 PERSONAL INFO */}
      {step === 1 && (
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="bg-slate-900/70 border border-slate-800 rounded-[32px] p-8"
        >
          <h2 className="text-3xl font-bold mb-8">
            Personal Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={
                formData.personalInfo.fullName
              }
              onChange={
                handlePersonalInfoChange
              }
              className="bg-slate-800 p-4 rounded-2xl outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={
                formData.personalInfo.email
              }
              onChange={
                handlePersonalInfoChange
              }
              className="bg-slate-800 p-4 rounded-2xl outline-none"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={
                formData.personalInfo.phone
              }
              onChange={
                handlePersonalInfoChange
              }
              className="bg-slate-800 p-4 rounded-2xl outline-none"
            />

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={
                formData.personalInfo.location
              }
              onChange={
                handlePersonalInfoChange
              }
              className="bg-slate-800 p-4 rounded-2xl outline-none"
            />

            <input
              type="text"
              name="linkedin"
              placeholder="LinkedIn URL"
              value={
                formData.personalInfo.linkedin
              }
              onChange={
                handlePersonalInfoChange
              }
              className="bg-slate-800 p-4 rounded-2xl outline-none"
            />

            <input
              type="text"
              name="github"
              placeholder="GitHub URL"
              value={
                formData.personalInfo.github
              }
              onChange={
                handlePersonalInfoChange
              }
              className="bg-slate-800 p-4 rounded-2xl outline-none"
            />
          </div>
        </motion.div>
      )}

      {/* STEP 2 EDUCATION */}
      {step === 2 && (
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="bg-slate-900/70 border border-slate-800 rounded-[32px] p-8"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">
              Education
            </h2>

            <button
              onClick={addEducation}
              className="bg-blue-600 px-5 py-3 rounded-xl"
            >
              Add Education
            </button>
          </div>

          {formData.education.map(
            (edu, index) => (
              <div
                key={index}
                className="grid md:grid-cols-3 gap-4 mb-6"
              >
                <input
                  type="text"
                  placeholder="College"
                  value={edu.college}
                  onChange={(e) =>
                    handleEducationChange(
                      index,
                      "college",
                      e.target.value
                    )
                  }
                  className="bg-slate-800 p-4 rounded-2xl"
                />

                <input
                  type="text"
                  placeholder="Degree"
                  value={edu.degree}
                  onChange={(e) =>
                    handleEducationChange(
                      index,
                      "degree",
                      e.target.value
                    )
                  }
                  className="bg-slate-800 p-4 rounded-2xl"
                />

                <input
                  type="text"
                  placeholder="Year"
                  value={edu.year}
                  onChange={(e) =>
                    handleEducationChange(
                      index,
                      "year",
                      e.target.value
                    )
                  }
                  className="bg-slate-800 p-4 rounded-2xl"
                />
              </div>
            )
          )}
        </motion.div>
      )}
            {/* STEP 3 SKILLS */}
      {step === 3 && (
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="bg-slate-900/70 border border-slate-800 rounded-[32px] p-8"
        >
          <h2 className="text-3xl font-bold mb-8">
            Skills
          </h2>

          <div className="flex gap-4">
            <input
              type="text"
              value={skillInput}
              onChange={(e) =>
                setSkillInput(e.target.value)
              }
              placeholder="React"
              className="flex-1 bg-slate-800 p-4 rounded-2xl outline-none"
            />

            <button
              onClick={() => {
                if (!skillInput.trim()) return;

                setFormData({
                  ...formData,
                  skills: [
                    ...formData.skills,
                    skillInput,
                  ],
                });

                setSkillInput("");
              }}
              className="bg-blue-600 px-6 rounded-2xl"
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            {formData.skills.map(
              (skill, index) => (
                <div
                  key={index}
                  className="bg-blue-500/20 text-blue-300 px-5 py-3 rounded-2xl"
                >
                  {skill}
                </div>
              )
            )}
          </div>
        </motion.div>
      )}

      {/* STEP 4 PROJECTS */}
      {step === 4 && (
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="bg-slate-900/70 border border-slate-800 rounded-[32px] p-8"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">
              Projects
            </h2>

            <button
              onClick={() =>
                setFormData({
                  ...formData,
                  projects: [
                    ...formData.projects,
                    {
                      name: "",
                      description: "",
                      techStack: "",
                    },
                  ],
                })
              }
              className="bg-blue-600 px-5 py-3 rounded-xl"
            >
              Add Project
            </button>
          </div>

          {formData.projects.map(
            (project, index) => (
              <div
                key={index}
                className="space-y-4 mb-8"
              >
                <input
                  type="text"
                  placeholder="Project Name"
                  value={project.name}
                  onChange={(e) => {
                    const updated = [
                      ...formData.projects,
                    ];

                    updated[index].name =
                      e.target.value;

                    setFormData({
                      ...formData,
                      projects: updated,
                    });
                  }}
                  className="w-full bg-slate-800 p-4 rounded-2xl"
                />

                <textarea
                  placeholder="Project Description"
                  value={project.description}
                  onChange={(e) => {
                    const updated = [
                      ...formData.projects,
                    ];

                    updated[index].description =
                      e.target.value;

                    setFormData({
                      ...formData,
                      projects: updated,
                    });
                  }}
                  className="w-full bg-slate-800 p-4 rounded-2xl h-32"
                />

                <input
                  type="text"
                  placeholder="Tech Stack"
                  value={project.techStack}
                  onChange={(e) => {
                    const updated = [
                      ...formData.projects,
                    ];

                    updated[index].techStack =
                      e.target.value;

                    setFormData({
                      ...formData,
                      projects: updated,
                    });
                  }}
                  className="w-full bg-slate-800 p-4 rounded-2xl"
                />
              </div>
            )
          )}
        </motion.div>
      )}

      {/* STEP 5 EXPERIENCE */}
      {step === 5 && (
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="bg-slate-900/70 border border-slate-800 rounded-[32px] p-8"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">
              Experience
            </h2>

            <button
              onClick={() =>
                setFormData({
                  ...formData,
                  experience: [
                    ...formData.experience,
                    {
                      company: "",
                      role: "",
                      duration: "",
                      description: "",
                    },
                  ],
                })
              }
              className="bg-blue-600 px-5 py-3 rounded-xl"
            >
              Add Experience
            </button>
          </div>

          {formData.experience.map(
            (exp, index) => (
              <div
                key={index}
                className="space-y-4 mb-8"
              >
                <input
                  type="text"
                  placeholder="Company"
                  value={exp.company}
                  onChange={(e) => {
                    const updated = [
                      ...formData.experience,
                    ];

                    updated[index].company =
                      e.target.value;

                    setFormData({
                      ...formData,
                      experience: updated,
                    });
                  }}
                  className="w-full bg-slate-800 p-4 rounded-2xl"
                />

                <input
                  type="text"
                  placeholder="Role"
                  value={exp.role}
                  onChange={(e) => {
                    const updated = [
                      ...formData.experience,
                    ];

                    updated[index].role =
                      e.target.value;

                    setFormData({
                      ...formData,
                      experience: updated,
                    });
                  }}
                  className="w-full bg-slate-800 p-4 rounded-2xl"
                />

                <input
                  type="text"
                  placeholder="Duration"
                  value={exp.duration}
                  onChange={(e) => {
                    const updated = [
                      ...formData.experience,
                    ];

                    updated[index].duration =
                      e.target.value;

                    setFormData({
                      ...formData,
                      experience: updated,
                    });
                  }}
                  className="w-full bg-slate-800 p-4 rounded-2xl"
                />

                <textarea
                  placeholder="Description"
                  value={exp.description}
                  onChange={(e) => {
                    const updated = [
                      ...formData.experience,
                    ];

                    updated[index].description =
                      e.target.value;

                    setFormData({
                      ...formData,
                      experience: updated,
                    });
                  }}
                  className="w-full bg-slate-800 p-4 rounded-2xl h-32"
                />
              </div>
            )
          )}
        </motion.div>
      )}

      {/* NAVIGATION */}
      <div className="flex justify-between mt-8">
        <button
          disabled={step === 1}
          onClick={() =>
            setStep(step - 1)
          }
          className="bg-slate-800 px-6 py-3 rounded-2xl disabled:opacity-50"
        >
          Previous
        </button>

        {step < 5 ? (
          <button
            onClick={() =>
              setStep(step + 1)
            }
            className="bg-blue-600 px-6 py-3 rounded-2xl"
          >
            Next
          </button>
        ) : (
          <button
            onClick={saveResume}
            disabled={saving}
            className="bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-3 rounded-2xl font-semibold"
          >
            {saving
              ? "Saving..."
              : "Save Resume"}
          </button>
          
        )
        }
        <button
  onClick={() =>
    navigate("/dashboard/resume-preview")
  }
>
  Preview Resume
</button>
      </div>
    </div>
  );
};

export default ResumeBuilder;