import React from 'react'
import './breadcrum.css'
import arrow_icon from '../Assets/Frontend_Assets/breadcrum_arrow.png'

const Breadcrum = (props) => {
    const {product} = props;
    
    if (!product) {
        return <div className='breadcrum'>Loading...</div>
    }
    
    return (
        <div className='breadcrum'>
            Home <img src={arrow_icon} alt="" />Shop <img src={arrow_icon} alt=''/>{product.category} <img src={arrow_icon} alt=''/> {product.name}
        </div>
    )
}

export default Breadcrum