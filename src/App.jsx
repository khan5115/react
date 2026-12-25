import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Timer from './components/Timer';
import LiveSearch from './components/LiveSearch';
import LiveSearchWithApi from './components/LiveSearchWithApi';

function App() {
  return (
    <>
      <h2>Timer Component</h2>
      <Timer />
      <br />
      <h2>Live Search Component</h2>
      <LiveSearch />
      <br />
      <h2>Live Search with API</h2>
      <LiveSearchWithApi />
    </>
  )
}

export default App;

