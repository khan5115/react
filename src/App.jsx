import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [starCount, setStarCount] = useState(5);
  const countHandler = (e) => {
    setStarCount(e.target.value);
  }
  const starClickHandler = (index) => {
    console.log(index);
  }
  return (
    <>
      <h2>Star rating.</h2>
      <div className="StarInput">
        <input type="text" onChange={countHandler} />
      </div>
      <div className="star-rating">
        {
          Array.from({length: starCount}, (_, index) => {
            return (
              <span key={index} style={{fontSize: "30px", 
              marginLeft: "3px" 
              }}
              onClick={() => starClickHandler(index+1)}>
                &#9734;
              </span>
            )
          }
          )
        }
      </div>
    </>
  )
}

export default App
