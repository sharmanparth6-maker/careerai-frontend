import { useState } from "react"

import axios from "axios"
import API_URL from "../config/api";

function ResumeUpload() {

  const [resume, setResume] =
    useState(null)

  const [loading, setLoading] =
    useState(false)



  const handleUpload =
    async (e) => {

      e.preventDefault()

      try {

        if (!resume) {

          alert("Please select resume")

          return

        }

        setLoading(true)

        const formData =
          new FormData()

        formData.append(
          "resume",
          resume
        )

        const token =
          localStorage.getItem("token")

        const res = await axios.post(

          `${API_URL}/api/users/upload-resume`,

          formData,

          {
            headers: {

              authorization: token,

              "Content-Type":
                "multipart/form-data",

            },
          }

        )

        alert(
          "Resume Uploaded 🚀"
        )

        console.log(res.data)

      } catch (error) {

        console.log(error)

        alert("Upload Failed")

      } finally {

        setLoading(false)

      }

    }



  return (

    <div className="min-h-screen text-white">

      <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-[40px] p-10">

        <h1 className="text-5xl font-black">
          Upload Resume
        </h1>

        <p className="text-slate-400 mt-4 text-lg">
          Upload your resume for AI analysis
          and recruiter visibility.
        </p>

        <form
          onSubmit={handleUpload}
          className="mt-12"
        >

          <div className="border-2 border-dashed border-slate-700 rounded-3xl p-12 text-center hover:border-blue-500 transition duration-300">

            <input

              type="file"

              accept=".pdf"

              onChange={(e) =>
                setResume(
                  e.target.files[0]
                )
              }

              className="text-slate-300"

            />

            <p className="text-slate-500 mt-6">
              Upload PDF Resume
            </p>

          </div>

          <button

            disabled={loading}

            className="w-full bg-blue-600 hover:bg-blue-700 transition duration-300 py-5 rounded-3xl text-lg font-bold mt-10"

          >

            {
              loading
              ? "Uploading..."
              : "Upload Resume"
            }

          </button>

        </form>

      </div>

    </div>

  )

}

export default ResumeUpload