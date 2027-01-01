import { useState } from 'react'
import './App.css'

function App() {
  const [showPassword, setShowPassword] = useState(true);
  const [password, setPassword] = useState("");
  const [username, setUserName] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
    console.log("user", username, password);
  }
  return (
    <>
      <div className="form">
        <form onSubmit={submitHandler}>
          <input type="text" placeholder="Enter user name..." value={username} onChange={(e) => setUserName(e.target.value)} />
          <br />
          <input type={showPassword ? "text" : "password"} 
          placeholder="Enter password..." value={password} onChange={(e) => setPassword(e.target.value)} />
          <button onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"}</button>
          <br />
          <input type="submit" />
        </form>

      </div>
    </>
  )
}

export default App
