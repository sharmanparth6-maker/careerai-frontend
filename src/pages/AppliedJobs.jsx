import { useEffect, useState } from "react"
import axios from "axios"
import API_URL from "../config/api";
function AppliedJobs() {

  const [applications, setApplications] =
    useState([])

  useEffect(() => {

    const fetchApplications =
      async () => {

        try {

          const token =
            localStorage.getItem("token")

          const res = await axios.get(

            `${API_URL}/api/applications/my-applications`,

            {
              headers: {
                authorization: token,
              },
            }

          )

          setApplications(res.data)

        } catch (error) {

          console.log(error)

        }

      }

    fetchApplications()

  }, [])

  return (

    <div>

      {/* HEADING */}
      <div>

        <h1 className="text-5xl font-black">
          Applied Jobs
        </h1>

        <p className="text-slate-400 text-lg mt-4">
          Track all your job applications here.
        </p>

      </div>

      {/* JOBS */}
      <div className="grid xl:grid-cols-2 gap-7 mt-14">

        {
          applications.map((application) => (

            <div
              key={application._id}
              className="bg-slate-900 border border-slate-800 rounded-[30px] p-8 hover:border-blue-500 transition duration-300"
            >

              <div className="flex items-start justify-between gap-5">

                <div>

                  <h1 className="text-3xl font-bold leading-snug">
                    {application.job.role}
                  </h1>

                  <p className="text-slate-400 mt-4 text-lg">
                    {application.job.company}
                  </p>

                  <p className="text-slate-500 mt-2">
                    {application.job.location}
                  </p>

                </div>

                <div className="bg-green-500/20 text-green-400 px-5 py-3 rounded-2xl text-sm font-semibold">
                  {application.status}
                </div>

              </div>

              <div className="mt-10 flex items-center justify-between">

                <h2 className="text-4xl font-black">
                  {application.job.salary}
                </h2>

                <p className="text-slate-500">
                  {
                    new Date(
                      application.createdAt
                    ).toLocaleDateString()
                  }
                </p>

              </div>

            </div>

          ))
        }

      </div>

    </div>

  )

}

export default AppliedJobs