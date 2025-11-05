import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import toast from 'react-hot-toast';
import '../Nav.css'

function Login ({setLogin}){
    const[email,setEmail]=useState('')
    const[password,setPassword]=useState('')
    const navigate=useNavigate('');
    axios.defaults.withCredentials=true;
    const handlesubmit=(e)=>{
        e.preventDefault();
        if(email=="" || password=="" ){
            console.log({message:"please enter valied data"})
               toast.error("please enter valied data",{position:'top-center'})
          }
        else{
          axios.post('https://backend-login-beige.vercel.app/login',{
            email,password
        })
        .then((res)=>{console.log(res)
     if(res.data.message=="success"){
      setLogin(true);
      toast.success(res.data.message,{position:"top-center"})
        navigate('/Dashboard');
     }})
        }   
    }
  return (
    <div>
    
      <h1>login</h1>
      <form onSubmit={handlesubmit}>
        email: <input type="email" value={email} placeholder='enter your email' onChange={e=>setEmail(e.target.value)}/><br></br><br></br>
        password: <input type="password" value={password}  placeholder='enter your password' onChange={e=>setPassword(e.target.value)}/><br></br><br></br>
         <button type='submit'>submit</button>
      </form>
        
    </div>
  )
}

export default Login
