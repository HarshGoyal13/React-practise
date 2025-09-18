import React from 'react'
import { useContext } from 'react'
import { UserContext } from '../Context/UserContext'

const Profile = () => {

     const {user} = useContext(UserContext)

     console.log(user)
  return (
    <div>
        <h1>Your Data</h1>
        <p>{user? user.name: "no name"}</p>
        <p>{user? user.email: "no email"}</p>
      
    </div>
  )
}

export default Profile