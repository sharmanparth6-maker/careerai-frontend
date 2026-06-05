import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import Button from "./Button"
import { useContext } from "react"
import { Authcontext } from "../context/Authcontext"
import { useState } from "react"
import { FiMenu, FiX } from "react-icons/fi"
function Navbar() {
  const navigate= useNavigate()
  const { user,setUser} = useContext(Authcontext)
  const [showDropdown, setShowDropdown] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  
// logout 
  const handleLogout = () => {

  localStorage.removeItem("token")

  setUser(null)
  setShowDropdown(false)

  navigate("/login")

}
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">

        <h1 className="text-3xl md:text-4xl font-black text-white cursor-pointer">
          CareerAI
        </h1>

        <div className="hidden md:flex items-center gap-12 text-lg text-slate-300 font-medium">

          <a onClick={()=>navigate('/')} href="#" className="hover:text-white transition duration-300">
            Home
          </a>

          <a href="#" className="hover:text-white transition duration-300">
            Jobs
          </a>

          <a onClick={()=>navigate('/dashboard')} href="#" className="hover:text-white transition duration-300">
            Dashboard
          </a>

          <a onClick={()=>navigate('/about')} href="#" className="hover:text-white transition duration-300">
            About
          </a>

        </div>
{/* MOBILE MENU BUTTON */}
<button
  onClick={() => setMobileMenu(!mobileMenu)}
  className="md:hidden text-white text-3xl"
>
  {mobileMenu ? <FiX /> : <FiMenu />}
</button>
        <div className="flex items-center gap-4">


{
  user ? (

    <div className="relative">

      {/* PROFILE BUTTON */}
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center gap-3 bg-slate-900/90 border border-slate-800 px-4 py-2 rounded-2xl hover:border-blue-500 transition-all duration-300 shadow-lg backdrop-blur-xl"
      >

        {/* AVATAR */}
        <div className="relative hidden md:flex">

  {/* Glow Effect */}
  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 blur-md opacity-70"></div>

  {/* Avatar */}
  <div className="relative w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 flex items-center justify-center font-black text-white text-xl border-2 border-white/20 shadow-[0_0_25px_rgba(59,130,246,0.6)]">
    {user?.name?.charAt(0).toUpperCase()}
  </div>

  {/* Online Dot */}
  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-slate-900 rounded-full"></div>

</div>

        {/* USER INFO */}
        <div className="flex flex-col items-start">

          <span className="text-white font-semibold text-sm">
            {user?.name}
          </span>

        

        </div>

      </button>

      {/* DROPDOWN */}
      {
        showDropdown && (

          <div className="absolute right-0 mt-4 w-64 bg-slate-900/95 border border-slate-800 rounded-3xl p-3 shadow-2xl backdrop-blur-2xl overflow-hidden z-50">

            {/* TOP USER INFO */}
            <div className="px-4 py-4 border-b border-slate-800">

              <h2 className="text-white font-semibold text-lg">
                {user?.name}
              </h2>

              <p className="text-slate-400 text-sm mt-1">
                {user?.email}
              </p>

            </div>

            {/* MENU */}
           <div className="mt-3 flex flex-col gap-1">

  <button
    onClick={() => navigate("/dashboard")}
    className="w-full text-left px-4 py-3 rounded-2xl text-slate-200 hover:bg-slate-800 hover:text-white transition duration-300"
  >
    Dashboard
  </button>

  <div className="h-px bg-slate-800 my-2" />

  <button
    onClick={handleLogout}
    className="w-full text-left px-4 py-3 rounded-2xl text-red-400 hover:bg-red-500/10 transition duration-300"
  >
    Logout
  </button>

</div>

          </div>

        )
      }

    </div>

  ) : (

  <div className="flex items-center gap-4">

  <button
    onClick={() => navigate('/login')}
    className="px-6 py-3 rounded-2xl border border-slate-700 text-slate-200 hover:bg-slate-800 transition duration-300 font-medium"
  >
    Login
  </button>

  <button
    onClick={() => navigate('/signup')}
    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl transition duration-300 font-medium shadow-lg shadow-blue-600/20"
  >
    Signup
  </button>

</div>

  )
}



        </div>

      </div>
      {/* MOBILE NAVIGATION */}
{
  mobileMenu && (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="md:hidden bg-slate-950 border-t border-slate-800"
    >
      <div className="flex flex-col p-6 gap-5">

        <button
          onClick={() => {
            navigate("/")
            setMobileMenu(false)
          }}
          className="text-left text-slate-300"
        >
          Home
        </button>

        <button
          onClick={() => {
            navigate("/about")
            setMobileMenu(false)
          }}
          className="text-left text-slate-300"
        >
          About
        </button>

        <button
          onClick={() => {
            navigate("/dashboard")
            setMobileMenu(false)
          }}
          className="text-left text-slate-300"
        >
          Dashboard
        </button>

        {
          !user && (
            <>
              <button
                onClick={() => {
                  navigate("/login")
                  setMobileMenu(false)
                }}
                className="text-left text-slate-300"
              >
                Login
              </button>

              <button
                onClick={() => {
                  navigate("/signup")
                  setMobileMenu(false)
                }}
                className="text-left text-blue-400"
              >
                Signup
              </button>
            </>
          )
        }

        {
          user && (
            <button
              onClick={handleLogout}
              className="text-left text-red-400"
            >
              Logout
            </button>
          )
        }

      </div>
    </motion.div>
  )
}
    </motion.nav>
  )
}

export default Navbar