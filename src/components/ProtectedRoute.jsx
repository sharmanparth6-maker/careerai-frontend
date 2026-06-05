import { useContext } from "react"
import { Navigate } from "react-router-dom"
import { Authcontext } from "../context/Authcontext"

function ProtectedRoute({ children }) {

  const { user,loading} = useContext(Authcontext)
 if (loading) {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white text-2xl">
      Loading...
    </div>
  )
}
  if (!user) {
    return <Navigate to="/login"  replace/>
  }

  return children
}

export default ProtectedRoute