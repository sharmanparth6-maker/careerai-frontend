import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { useContext } from "react"
import { Authcontext } from "../context/Authcontext"
import API_URL from "../config/api";
function Login() {

  const navigate = useNavigate()
   const { setUser } = useContext(Authcontext)

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const res = await axios.post(
        `${API_URL}/api/auth/login`,
        formData
      )

          // SAVE TOKEN
      localStorage.setItem(
        "token",
        res.data.token
      )
 setUser(res.data.user)

      alert("Login Successful 🚀")

      navigate("/")

    } catch (error) {

      console.log(error)

      alert(
        error.response?.data?.message ||
        "Login Failed"
      )

    }

  }
  

  return (

    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-10">

        <h1 className="text-4xl font-bold text-center">
          Welcome Back
        </h1>

        <p className="text-slate-400 text-center mt-3">
          Login to continue your journey
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-5"
        >

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="bg-slate-950 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-blue-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            className="bg-slate-950 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-blue-500"
          />

          <button className="bg-blue-600 hover:bg-blue-700 transition rounded-xl py-4 text-lg font-semibold mt-4">
            Login
          </button>

        </form>

      </div>

    </div>

  )
}

export default Login