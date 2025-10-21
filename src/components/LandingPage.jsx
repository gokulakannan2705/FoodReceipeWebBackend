import React from 'react'
import { assets } from '../assets/asset'

const LandingPage = () => {
    return (
        <>
            <div className="flex px-[150px] items-center justify-center h-screen gap-30">
                <div className="text-left space-y-30">
                    <h1 className="text-5xl font-bold mb-6 leading-snug">
                        Learn. <span className='text-orange-500'>Cook.</span> Share. <br /> Cooking Made Easy.
                    </h1>
                    <p className="text-gray-600 text-base w-120 mb-[40px]">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat magni
                        quidem illum vel dolore modi dolorum corporis ratione eius, facilis vitae
                        culpa iusto nesciunt sed sint, animi deserunt ipsa ipsam.
                    </p>

                    <button className='bg-orange-500 px-4 py-3 rounded-full text-white font-medium'>Explore Categories</button>
                </div>

                <div>
                    <img className="w-[450px] max-w-full" src={assets.bg} alt="Cooking" />
                </div>
            </div>
        </>
    )
}

export default LandingPage
