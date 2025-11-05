import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Dashboard  ()  {
let [email,setEmail]=useState('')
let navigate=useNavigate()
axios.defaults.withCredentials=true
useEffect(()=>{
axios.get('http://localhost:5000/api/dashboard')
.then((res)=>{
  if(res.data.message)
  {
    console.log("error");
    navigate('/Login');
  }
  setEmail(res.data.email)
})

},[])
  return (
    <div>
      <h1>welcome... {email}</h1>
    </div>
  )
}

export default Dashboard
