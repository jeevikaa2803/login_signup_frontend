import React from 'react'
import {Link, useNavigate} from 'react-router-dom'
import '../Nav.css'
function Navbar({login,setLogin}){
  let navigate=useNavigate()
  return (
    
     
      <nav>
         <h1>office</h1>
        <ul>
            <li>
                {login ? (<>
                  <Link to='/Dashboard'>Dashboard</Link>


                  <button onClick={()=>{
                    setLogin(false);
                    navigate('/')
                    
                  }
                  }>logout</button>

                </>
                
                )
               : (
                <>
                
                  <Link to="/">Home</Link>
                <Link to="/Signup">Signup</Link>
                <Link to="/Login">Login</Link>
                </>
                 
                ) }
               
            </li>
        </ul>
      </nav>
   
  )
}

export default Navbar
