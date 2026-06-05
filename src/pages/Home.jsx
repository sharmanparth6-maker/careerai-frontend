import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import CompanyCard from "../components/CompanyCard";
import { companies } from "../utils/companiesData";
import SearchBar from "../components/Searchbar";
import JobCard from "../components/JobCard";
import { useState, useRef } from "react";
import { useEffect } from "react";
import API_URL from "../config/api";
import axios from "axios";
function Home() {
  const [search, setSearch] = useState("");
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([])
  const [category, setCategory] =
  useState("All")
  // filter jobs
const filteredJobs = jobs.filter((job) => {

  const matchesSearch =

    job.role
      .toLowerCase()
      .includes(search.toLowerCase())

    ||

    job.company
      .toLowerCase()
      .includes(search.toLowerCase())

  const matchesCategory =

    category === "All"

    ||

    job.role
      .toLowerCase()
      .includes(category.toLowerCase())

    ||

    job.type
      .toLowerCase()
      .includes(category.toLowerCase())

  return (
    matchesSearch &&
    matchesCategory
  )

})


  const jobsSectionRef = useRef(null);

  const scrollToJobs = () => {
    jobsSectionRef.current.scrollIntoView({
      behavior: "smooth"
    });
  };
  // fetch jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/jobs`);

        setJobs(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    const fetchApplications = async () => {

  try {

    const token =
      localStorage.getItem("token")

    if (!token) return

    const res = await axios.get(

      `${API_URL}/api/applications/my-applications`,

      {
        headers: {
          authorization: token,
        },
      }

    )

    // STORE ONLY JOB IDS
    const appliedJobIds =
      res.data.map(

        (application) =>
          application.job._id.toString()

      )

    setAppliedJobs(appliedJobIds)

  } catch (error) {

    console.log(error)

  }

}
// fetch save jobs
const fetchSavedJobs = async () => {

  try {

    const token =
      localStorage.getItem("token")

    if (!token) return

    const res = await axios.get(

      `${API_URL}/api/saved-jobs/my-saved-jobs`,

      {
        headers: {
          authorization: token,
        },
      }

    )

    const savedJobIds =
      res.data.map(

        (savedJob) =>
          savedJob.job._id.toString()

      )

    setSavedJobs(savedJobIds)

  } catch (error) {

    console.log(error)

  }

}

    fetchJobs();

  fetchApplications();
  fetchSavedJobs()
  }, []

);

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/20 blur-[140px] rounded-full"></div>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-44 pb-28 flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="uppercase tracking-[0.3em] text-blue-400 font-semibold text-sm md:text-base"
        >
          AI Powered Career Platform
        </motion.p>

        <motion.h1
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="mt-8 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.05] tracking-tight max-w-6xl"
        >
          Build Your Future
          <br />
          With
          <span className="text-blue-500"> Smart Hiring</span>
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 max-w-3xl text-lg md:text-2xl leading-relaxed text-slate-400"
        >
          Discover opportunities, connect with recruiters, and accelerate your
          career using modern AI-powered tools.
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-14 flex flex-col sm:flex-row items-center gap-6"
        >
          <button className="px-10 py-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-xl font-semibold transition-all duration-300 shadow-2xl shadow-blue-500/30 hover:scale-105">
            Start Exploring
          </button>

          <button className="px-10 py-5 rounded-2xl border border-white/10 hover:bg-white/5 text-xl font-semibold transition-all duration-300">
            Post a Job
          </button>
        </motion.div>

        {/* STATS */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 w-full max-w-5xl"
        >
          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">
            <h2 className="text-5xl font-black text-blue-400">10K+</h2>
            <p className="mt-3 text-slate-400 text-lg">Active Job Openings</p>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">
            <h2 className="text-5xl font-black text-blue-400">5K+</h2>
            <p className="mt-3 text-slate-400 text-lg">Recruiters Hiring</p>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">
            <h2 className="text-5xl font-black text-blue-400">15K+</h2>
            <p className="mt-3 text-slate-400 text-lg">
              Career Success Stories
            </p>
          </div>
        </motion.div>
      </section>
      {/* search bar */}
      <SearchBar
        search={search}
        setSearch={setSearch}
        scrollToJobs={scrollToJobs}
      />
      {/* companies */}
      <section className="max-w-7xl mx-auto px-8 py-24">
        <h1 className="text-5xl font-bold text-center">
          Trusted By Top Companies
        </h1>

        <p className="text-slate-400 text-center mt-5 text-xl">
          Discover opportunities from world-class companies
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {companies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      </section>
      {/* job card */}
      <div className="flex flex-wrap justify-center gap-4 mt-12 bg-slate-900/60 border border-slate-800 p-4 rounded-3xl backdrop-blur-xl w-fit mx-auto">

  {
    [
      "All",
      "Frontend",
      "Backend",
      "Full Stack",
      "Internship",
      "Remote"
    ].map((item) => (

      <button
        key={item}

        onClick={() =>
          setCategory(item)
        }

        className={`

          px-6 items-center py-3 rounded-2xl
          transition duration-300
          font-medium

          ${
            category === item

            ? "bg-blue-600 text-white"

            : "bg-slate-900 text-slate-300 hover:bg-slate-800"
          }

        `}
      >

        {item}

      </button>

    ))
  }

</div>

      <section ref={jobsSectionRef} className="max-w-7xl mx-auto px-8 py-24">
        <h1 className="text-5xl font-bold text-center">Featured Jobs</h1>

        <p className="text-slate-400 text-center mt-5 text-xl">
          Explore top opportunities from leading companies
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 items-stretch">
          {filteredJobs.map((job) => (
            <JobCard key={job._id} job={job} isApplied={appliedJobs.includes(job._id.toString())} isSaved={
  savedJobs.includes(  job._id.toString() )} setAppliedJobs={setAppliedJobs} setSavedJobs={setSavedJobs}/>
))}
        </div>
      </section>
    </div>
  );
}

export default Home;
