import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../components/Navbar'
import toast from 'react-hot-toast'
function Signup({setLogin}) {
    const[email,setEmail]=useState('')
     const[password,setPassword]=useState('')
     const[name,setName]=useState('')
        const navigate=useNavigate();
        const handlesubmit=(e)=>{
            e.preventDefault();
          if(!email,!password,!name){
            console.log({message:"please enter valied data"})
               toast.error("please enter valied data",{position:'top-center'})
          }
          else{
            axios.post('https://backend-login-beige.vercel.app/signup',{email,password,name})
            .then((res)=>{
              console.log(res); 
              if(res.data.message)
              {
                toast.success(res.data.message,{position:'top-center'})
                setLogin(true)
                  navigate('/Dashboard')
            
              }
              else{
                toast.error("already ",{position:'top-center'})
              }
        })
              .catch((err)=>{console.log(err)});
      }
        }
  return (
    <div>
   
        <h1>signup</h1>
        <form onSubmit={handlesubmit}>
       name: <input type="name" value={name} placeholder='enter your name'onChange={e=>setName(e.target.value)}/><br></br><br></br>
       email:  <input type="email" value={email} placeholder='enter your email' onChange={e=>setEmail(e.target.value)}/><br></br><br></br>
        password:  <input type="password" value={password}  placeholder='enter your password' onChange={e=>setPassword(e.target.value)}/><br></br><br></br>
         <button type='submit'>submit</button>
         </form>
            
    </div>
  )
}

export default Signup
