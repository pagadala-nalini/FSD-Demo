import React, { useState } from 'react'

import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("Hello User");

  if(isLoggedIn){
    setMessage("Welcome User");
  } else {
    setMessage("Please Login");
  }

  return (
    <>
      <div>
        <h1>If-Else Conditional Rendering</h1>
        {message}
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? "Logout" : "Login"}
          </button>
       </div> 
    </>
  )
}

export default App
