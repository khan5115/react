import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css';
import Banner from './components/Banner';
import image1 from './assets/banner/image1.jpg';
import image2 from './assets/banner/image2.jpg';
import image3 from './assets/banner/image3.jpg';

function App() {
  const [count, setCount] = useState(0);
  const banners = [
    {
      id: 1,
      title: "Banner1",
      description: "This is first banner image.",
      url: image1
    },
    {
      id: 2,
      title: "Banner2",
      description: "This is second banner image.",
      url: image2
    },
    {
      id: 3,
      title: "Banner3",
      description: "This is third banner image.",
      url: image3
    }
  ]
  return (
    <>
      <Banner bannerData={banners} />
    </>
  )
}

export default App
