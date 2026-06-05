import { useState } from "react"

function ApplyModel({ job, setShowModel }) {

const [formData,setFormData] =useState({
    email:"",
    resume:"",

})
const handelChange=(e)=>{
    setFormData({
        ...formData,
        [e.target.name]:e.target.value
    })


}

const handelSubmit=(e)=>{
    e.preventDefault()
    console.log(formData)
    alert("application submited")
    setShowModel(false)
}
  return (

    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-6">

      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-10 relative">

        {/* Close Button */}
        <button
          onClick={() => setShowModel(false)}
          className="absolute top-5 right-5 text-slate-400 hover:text-white text-2xl"
        >
          ×
        </button>

        <h1 className="text-4xl font-bold">
          Apply for Job
        </h1>

        <p className="text-slate-400 mt-4 text-lg">
          {job.role} at {job.company}
        </p>

        <form onSubmit={handelSubmit} className="mt-10 flex flex-col gap-5">

       <input
  type="email"
  name="email"
  placeholder="Enter your email"
  onChange={handelChange}
  value={formData.email}
  className="bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
/>

        <input
  type="text"
  name="resume"
  placeholder="Paste Resume Link"
  onChange={handelChange}
  value={formData.resume}
  className="bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4"
/>

          <button className="bg-blue-600 hover:bg-blue-700 rounded-2xl py-4 text-lg font-semibold transition">
            Submit Application
          </button>

        </form>

      </div>

    </div>

  )
}

export default ApplyModel