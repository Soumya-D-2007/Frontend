import React from 'react'
import "./navbar.css";
const Navbar = () => {
  return (
    <div>

      <div className='navbar-parent'>
        <div><h1>ShopEasy</h1> </div> 
        <div className='nav-options'>
         <p>Home </p>
          <p>Products</p>
          <p>Cart</p>
          <p>Wishlist </p>
          
        </div>
      </div>

    </div>
  )
}

export default Navbar