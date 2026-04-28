import React from 'react'
import "./body.css";
const Body = ({img,name,price ,box}) => {
  return (
    <div>
      <div className='body-main-style'>

        <div className='card'>
        <img src={img} alt="" className='image-style'/>
        <h3 className='title'>{name}</h3>
        <p className='price'>{price}</p>
       
        <button className='Add '> Add to cart </button>
        
        
        </div>
      </div>
    </div>
  )
}

export default Body