import { useEffect, useState } from "react"

import axios from "axios"
import API_URL from "../config/api";

function SavedJobs() {

  const [savedJobs, setSavedJobs] =
    useState([])

  useEffect(() => {

    const fetchSavedJobs =
      async () => {

        try {

          const token =
            localStorage.getItem("token")

          const res = await axios.get(

            `${API_URL}/api/saved-jobs/my-saved-jobs`,

            {
              headers: {
                authorization: token,
              },
            }

          )

          setSavedJobs(res.data)

        } catch (error) {

          console.log(error)

        }

      }

    fetchSavedJobs()

  }, [])

  return (

    <div>

      {/* HEADING */}
      <div>

        <h1 className="text-5xl font-black">
          Saved Jobs
        </h1>

        <p className="text-slate-400 text-lg mt-4">
          Your bookmarked opportunities.
        </p>

      </div>

      {/* JOBS */}
      <div className="grid xl:grid-cols-2 gap-7 mt-14">

        {
          savedJobs.map((savedJob) => (

            <div
              key={savedJob._id}
              className="bg-slate-900 border border-slate-800 rounded-[30px] p-8 hover:border-pink-500 transition duration-300"
            >

              <div className="flex items-start justify-between gap-5">

                <div>

                  <h1 className="text-3xl font-bold">
                    {savedJob.job.role}
                  </h1>

                  <p className="text-slate-400 mt-4 text-lg">
                    {savedJob.job.company}
                  </p>

                  <p className="text-slate-500 mt-2">
                    {savedJob.job.location}
                  </p>

                </div>

                <div className="bg-pink-500/20 text-pink-400 px-5 py-3 rounded-2xl text-sm font-semibold">
                  Saved ❤️
                </div>

              </div>

              <div className="mt-10 flex items-center justify-between">

                <h2 className="text-4xl font-black">
                  {savedJob.job.salary}
                </h2>

                <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl transition font-medium">
                  Apply Now
                </button>

              </div>

            </div>

          ))
        }

      </div>

    </div>

  )

}

export default SavedJobs