import React from 'react'
import './productdisplay.css'
import star_icon from '../Assets/Frontend_Assets/star_icon.png'
import star_dull_icon from '../Assets/Frontend_Assets/star_dull_icon.png'

const ProductDisplay = (props) => {
  const {product} = props;
  return (
    <div className='product-display'>
        <div className="product-display-left">
            <div className="productdisplay-image-list">
              <img src={product.image} alt="" />
              <img src={product.image} alt="" />
              <img src={product.image} alt="" />
              <img src={product.image} alt="" />
            </div>
            <div className="productdisplay-image">
              <img className= 'productdisplay-main-img ' src={product.image} alt="" />
            </div>
        </div>
        <div className="product-display-right">
             <h1>{product.name}</h1>
            <div className='productdisplay-right-star'>
              <img src={star_icon} alt="" />
              <img src={star_icon} alt="" />
              <img src={star_icon} alt="" />
              <img src={star_icon} alt="" />
              <img src={star_dull_icon} alt="" />
            </div>
            <div className="productdisplay-right-prices">
              
            </div>
        </div>
    </div>
  )
}

export default ProductDisplay