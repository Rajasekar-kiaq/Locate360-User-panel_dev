import React, { useEffect, useState } from 'react'
import { userDetailsApi } from './RegisterApi'
import { useNavigate } from 'react-router-dom'

export const Account = () => {
    const navigate = useNavigate()
  const [user, setUser] = useState({
    name: "",
    email: "",
    localId: ""
  })

  useEffect(() => {
    userDetailsApi()
      .then((response) => {
        const userData = response.data.users[0]

        setUser({
          name: userData.displayName,
          email: userData.email,
          localId: userData.localId
        })

        console.log("User data:", userData)
      })
      
  }, [])

  const handleLogOut=()=>{
    localStorage.removeItem("idToken")
    navigate('/loginpage')
  }

  
  return (
    <div>
      <h1>Account</h1>

      {user.name && user.email && user.localId ? (
        <div>
          <p>Hi {user.name}, Your Firebase Id is {user.localId}</p>
          <p>Your email Id is {user.email}</p>

          <button type='submit' onClick={handleLogOut}>logout</button>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  )
}


