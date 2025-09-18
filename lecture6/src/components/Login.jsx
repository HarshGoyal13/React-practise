


import React from 'react'
import { useContext } from 'react'
import { useState } from 'react'
import { UserContext } from '../Context/UserContext'



const Login = () => {

    const {user,setUser} = useContext(UserContext)

    const [formData, setFormData] = useState({
        name:"",
        email:"",
    })

    const handelOnChange = (e)=>{
        setFormData({...formData, [e.target.name]:e.target.value});
    }

    const handelOnCLick  = (e)=>{
        e.preventDefault();
        console.log(formData);
        setUser(formData);

        setFormData({name:" ",email:" "});
  

    }

  return (
    <>
        <h1>Please LogiN</h1>

        <form>

            <input type="text" name="name" value={formData.name} placeholder='Enter name' onChange={handelOnChange}/>
            <input type="email" name="email" value={formData.email} placeholder='Enter email' onChange={handelOnChange} />

            <button onClick={handelOnCLick}>SUBMIT</button>
         
        </form>
    </>
  )
}

export default Login
