import React from 'react'
import "./footer.css";

const Footer = () => {
  return (
    <div className='footer-main'>
      <h1>footer</h1> 
      
      <div className='about-section'>
        
        <h2>SHOP</h2>
        <p>New Arrivals</p>
        <p>Collections</p>
        <p>Accessories</p>
        <p>Shoes</p>
      </div>
       <div className='about-section'>
        <h2>POPULAR</h2>
        <p>Seasonal Favorites </p>
        <p>Must-Have Bags</p>
        <p>Cozy Knitwear</p>
        <p>Trendy Accessories</p>
       </div>
       <div className='about-section'>
        <h2>SUPPORT</h2>
        <p>Contact us</p>
        <p>Account</p>
        <p>Store Locations</p>
        <p> Shipping And Delivery</p>
        <p>Returns</p>
       </div>
       <div className='about-section'>
       <h2>INFO</h2>
       <p>About</p>
       <p>Career</p>
       <p>Sustainability</p>
       <p>Investor Relations</p>
       <p>Press</p>
       </div>
    </div>
  )
}

export default Footer