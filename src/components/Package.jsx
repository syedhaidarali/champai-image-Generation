import React from 'react'
import { icon1, icon2, icon3 } from '../assets'

const Package = () => {
  return (
    <div className="package-sec">
        <h1>Choose Pricing Package</h1>
        <p>AI content generation website is a platform that utilizes <br />
           artificial intelligence technologies, such as natural</p>
           <div className="packege-btn">
             <button>Monthly</button>
             <button>Yearly</button>
           </div>
        <div className="package-cards">
          <div className="package-card1">
            <img src={icon1} alt="" />
            <h4>Beginner Package</h4>
            <p>AI content generation website is a platform <br />
             that utilizes artificial intelligence</p>
             <h1>$199 <span><sup>/month</sup></span></h1>
             <h5>What's Included</h5>
             <ol>
                <li>10000 words/monthly</li>
                <li>Write in 10 languages</li>
                <li>Customer support</li>
                <li>Unlimited AI tools</li>
                <li>Money back guarantee</li>
             </ol>
            <div className='btn-grup'>
                 <button className='grup1'><a href="#">Start Trial</a></button>
                 <button className='grup2'><a href="#">PurchaseNow</a></button>
             </div>
          </div>
          <div className="package-card2">
            <img src={icon2} alt="" />
            <h4>Beginner Package</h4>
            <p>AI content generation website is a platform <br />
             that utilizes artificial intelligence</p>
             <h1>$299<span><sup>/month</sup></span></h1>
             <h5>What's Included</h5>
             <ol>
                <li>10000 words/monthly</li>
                <li>Write in 10 languages</li>
                <li>Customer support</li>
                <li>Unlimited AI tools</li>
                <li>Money back guarantee</li>
             </ol>
            <div className='btn-grup'>
                 <button className='grup1'><a href="#">Start Trial</a></button>
                 <button className='grup2'><a href="#">PurchaseNow</a></button>
             </div>
          </div>
          <div className="package-card3">
            <img src={icon3} alt="" />
            <h4>Beginner Package</h4>
            <p>AI content generation website is a platform <br />
             that utilizes artificial intelligence</p>
             <h1>$399 <span><sup>/month</sup></span></h1>
             <h5>What's Included</h5>
             <ol>
                <li>10000 words/monthly</li>
                <li>Write in 10 languages</li>
                <li>Customer support</li>
                <li>Unlimited AI tools</li>
                <li>Money back guarantee</li>
             </ol>
            <div className='btn-grup'>
                 <button className='grup1'><a href="#">Start Trial</a></button>
                 <button className='grup2'><a href="#">PurchaseNow</a></button>
             </div>
          </div>
        </div>
    </div>
  )
}

export default Package