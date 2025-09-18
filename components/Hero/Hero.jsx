import React from 'react'
import './hero.css'
// import { ArrowRight, ShoppingBag } from "lucide-react";
import hand_icon from '../Assets/Frontend_Assets/hand_icon.png'
import arrow_icon from '../Assets/Frontend_Assets/arrow.png'
import hero_image from '../Assets/Frontend_Assets/hero_image.png'

const Hero = () => {
  return (
    <div className='hero'>
        <div className="hero-left">
             <h2>NEW ARRIVALS ONLY</h2>
            <div>
                <div className="hero-hand-icon">
                    <p>New</p>
                    <img src={hand_icon} alt=''></img>
                </div>
                <p>Collections</p>
                <p>For Everyone</p>
            </div>
            <div className="hero-latest-btn">
                <div>Latest Collections</div>
                <img src={arrow_icon} alt="" />
            </div>
        </div>
        <div className="hero-right">
           <img src={hero_image} alt="" />

        </div>
    </div>
    
    //   <section
    //   id="home"
    //   className="relative w-full h-[90vh] flex items-center justify-center bg-gradient-to-r from-pink-50 to-white px-16"
    // >
    //   <div className="container mx-auto flex items-center justify-between max-w-[1600px]">
    //     {/* Text Block */}
    //     <div className="flex flex-col max-w-xl">
    //       <h1 className="text-6xl font-bold leading-tight text-gray-900">
    //         Elevate Your <span className="text-pink-600">Style</span> <br />
    //         with Premium Fashion
    //       </h1>
    //       <p className="text-lg text-gray-600 mt-6 max-w-lg">
    //         Discover the latest trends and upgrade your wardrobe with our
    //         exclusive summer collection designed to make you stand out.
    //       </p>

    //       {/* Buttons */}
    //       <div className="mt-8 flex gap-4">
    //         <Button className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-4 text-lg rounded-full shadow-lg">
    //           Shop Now
    //         </Button>
    //         <Button
    //           variant="outline"
    //           className="border-gray-400 text-gray-700 px-8 py-4 text-lg rounded-full"
    //         >
    //           Explore Collection
    //         </Button>
    //       </div>
    //     </div>

    //     {/* Hero Image */}
    //     <div className="w-[550px] h-[700px] rounded-2xl overflow-hidden shadow-xl">
    //       <img
    //         src={hero_image}
    //         alt="Hero Fashion"
    //         className="w-full h-full object-cover"
    //       />
    //     </div>
    //   </div>
    // </section>
  )
}

export default Hero