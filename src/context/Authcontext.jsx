import {createContext, useEffect,  useState} from "react"
import axios from "axios"
import API_URL from "../config/api";

export const Authcontext = createContext()

function AuthProvider({ children }) {
const [user, setUser] = useState(null)
const [loading, setLoading] = useState(true)

 useEffect(() => {

  const fetchUser = async () => {

    const token = localStorage.getItem("token")

   if (!token) {
  setLoading(false)
  return
}

    try {

      const res = await axios.get(
        `${API_URL}/api/auth/me`,
        {
          headers: {
            authorization: token,
          },
        }
      )

      setUser(res.data)
      setLoading(false)

    } catch (error) {

      console.log(error)

      localStorage.removeItem("token")
      setLoading(false)

    }

  }

  fetchUser()

}, [])

  return (

    <Authcontext.Provider
      value={{user,setUser,loading}   }
    >

      {children}

    </Authcontext.Provider>

  )

}

export default AuthProvider