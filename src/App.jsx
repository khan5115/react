import { useState, useMemo } from 'react'
import './App.css'

const nums = new Array(40_000_00).fill(0).map((_, i) => {
  return {
    index: i,
    isMagical: i === 15_000_00
  }
});

function App() {
  const [count, setCount] = useState(0);
  const [numbers, setNumbers] = useState(nums);

  const countHandler = () => {
    setCount(count+1);
  }
  const t1 = performance.now();
  //const magical = numbers.find(item => item.isMagical === true);
  const magical = useMemo(() => numbers.find(item => item.isMagical === true), [numbers])
  const t2 = performance.now();
  console.log(`time, ${(t2-t1).toFixed(2)} ms`);
  // without useMemo we can see approx 10ms for calculation that time
  // we are saving here with using useMemo.
  
  return (
    <>
      <h2>Without useMemo</h2>
      <p>Magical number is {magical.index}</p>
      <div className="counter">
        <button onClick={countHandler}>Count {count}</button>
      </div>
    </>
  )
}

export default App
