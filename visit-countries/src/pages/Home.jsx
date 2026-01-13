import "./home.css";

import { FaLongArrowAltRight } from "react-icons/fa";

export const Home = ()=>{
    
  return <div className="home">
    <div className="heading">
      <h1>Explore the World,One Contary at a Time</h1>
      <p>Discover the history, culture, and beauty of every nation. Sort, Search and filter to countries to find the details you need.</p>
      <button>Start Exploring <FaLongArrowAltRight/></button>

    </div>
    <div className="world">
      <img src="./world.png" alt=""/>
    </div>
  </div>
}
