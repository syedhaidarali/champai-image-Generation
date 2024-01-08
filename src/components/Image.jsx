import React from 'react'
import { gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7 } from '../assets'

const Image = () => {
  return (
   <div className="image-section">
    <h1>Check Out the Beauty of <br />
        AI Image Generation</h1>
        <p>AI content generation website is a platform that utilizes <br />
            artificial intelligence technologies, such as natural</p>
            <div className="btns">
                <div className="first">
                <button className='active'>Animal</button>
                <button>Anime</button>
                <button>Carton</button>
                <button>Fashion</button>
                <button>Landscapes</button>
                <button>Food</button>
                <button>Sci-Fi</button>
                <button>Illustrations</button>
                <button>Vehicles</button>
                <button>Isometric</button>
                <button>Interior</button>
                </div>
               <div className="second">
               <button>Background</button>
                <button>Natural</button>
                <button>Retro</button>
                <button>Religious</button>
                <button>Town</button>
                <button>Watercolor</button>
                <button>Music</button>
                <button>Cinema</button>
                <button>Science</button>
                <button>Space</button>
                <button>Astrology</button>
                <button>Anime</button>
               </div>
                <div className="last">
                <button>Rocket</button>
                <button>Alien</button>
                <button>Abstract</button>
                <button>Cartoon</button>
                </div>
            </div>
            <div className="gallery">
               <div className="gallery-1">
               <img src={gallery1} alt="" />
                <span><img src={gallery2} alt="" /></span>
               </div>
                <div className="gallery-2">
                <img src={gallery3} alt="" />
                <img src={gallery4} alt="" />
                <img src={gallery5} alt="" />
                </div>
               <div className="gallery-3">
               <img src={gallery6} alt="" />
                <img src={gallery7} alt="" />
               </div>
            </div>
   </div>
  )
}

export default Image