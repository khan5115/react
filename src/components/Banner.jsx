import {useState} from "react";
import './Banner.css';

const Banner = (props) => {
  const banners = props.bannerData;
  const [currentIndex, setCurrentIndex] = useState(0);
  const clickHandler = (type) => {
    if (type === "prev") {
     setCurrentIndex(prev => { 
      if (prev > 0) {
        return prev - 1
      }
      return prev
    })
    } if (type === "next") {
      setCurrentIndex(prev => {
        if (prev < banners.length - 1) {
          return prev + 1
        }
        return prev
      })
    }
  }
  console.log("banner index", currentIndex);
  return (
    <div className="banner-container">
      {
        banners.length > 0 && 
        banners.map(banner => {
          return (
            <div className="banner-item" key={banner.id} style={{display: currentIndex === banner.id - 1  ? "block" : "none"}}>
              <div className="title">{banner.title}</div>
              <div className="image"><img src={banner.url} alt={banner.title} /></div>
            </div>
          )
        }) 
      }
      {
        banners.map(banner => {
          return (
            <div key={banner.id} className="bullet" style={{display: "inline-block"}}>
              <button 
              onClick={() => setCurrentIndex(banner.id - 1)}
              style={{fontWeight: currentIndex === banner.id - 1 ? "bold" : "normal"}}>
                {banner.id}
              </button>
            </div>
          )
        })
      }
      <div className="prev-next">
        <button disabled={currentIndex === 0 ? true : false} onClick={() => clickHandler("prev")}>Prev</button>
        <button disabled={currentIndex === banners.length - 1 ? true : false} onClick={() => clickHandler("next")}>Next</button>
      </div>
    </div>
  )
}
export default Banner;
