import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [starCount, setStarCount] = useState(5);
  const [selectedStar,setSelectedStar] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const countHandler = (e) => {
    const value = Number(e.target.value);
    setStarCount(value);
  }
  const starClickHandler = (index) => {
    setSelectedStar(index);
  }
  return (
    <>
      <h2>Star rating.</h2>
      <div className="StarInput">
        <input type="number" min="1" max="10" value={starCount} onChange={countHandler} />
      </div>
      <div className="star-rating">
        {
          Array.from({length: starCount}, (_, index) => {
            return (
              <button 
              type="button"
              key={index+1} style={{fontSize: "30px", 
              marginLeft: "3px",
              cursor: "pointer",
              background: "transparent",
              border: "none",
              outline: "none",
              padding: 0,
              margin: 0
              }}
              onMouseEnter={() => setHoveredStar(index + 1)}
              onMouseLeave={() => setHoveredStar(0)}
              onClick={() => starClickHandler(index+1)}>
                {(hoveredStar || selectedStar) >= index + 1 ? '★' : '☆'}
                
              </button>
            )
          }
          )
        }
      </div>
      <div>Rating is: {selectedStar}/{starCount}</div>
    </>
  )
}

export default App
