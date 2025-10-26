import React, { useState } from 'react'
import './LoginpopUp.css'
import { assets } from '../../assets/assets'

const LoginpopUp = ({setShowLogin}) => {
      const [currentState, setCurrentState] = useState("Login")

  return (

    <div className='login-popUp'>
      <form action="" className="login-popUp-container">
        <div className="login-popUp-title">
          <h2>{currentState}</h2>
          <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-popUp-Input">
          {currentState==="Login"?<></>:<input type="text" placeholder='your name' required />
}
          <input type="email" placeholder="your email" required id="" />
          <input type="password" placeholder='your password' required />
        </div>
        <button className='sign-login'>{currentState==="Sign Up"?"Create Account":"Login"}</button>

        <div className="login-popUp-condition">
          <input type="checkbox" readOnly />
          <p>By continuing,i agree to the term of use & Privacy policy.</p>
        </div>
        {currentState==="Login"
        ?<p>create a new account? <span onClick={()=>setCurrentState("Sign Up")}>Click here</span></p>
        :<p>Already have an account <span onClick={()=>setCurrentState("Login")} >Loing here</span></p>


}
      </form>
    </div>
  )
}

export default LoginpopUp
