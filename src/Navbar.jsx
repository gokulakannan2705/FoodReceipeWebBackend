import React from 'react'
import { Search, Heart, User } from "lucide-react";

const Navbar = () => {
    return (
        <>
            <div className="flex justify-between items-center shadow-sm px-[100px]">
                <div className="flex items-center gap-2 p-4">
                    <h2 className='bg-orange-500 text-white p-2 text-lg font-bold rounded-full'>TB</h2>
                    <p className='text-2xl font-bold'>Tasty Bites</p>
                </div>
                <div className="font-medium text-[16px]">
                    <ul className="flex items-center gap-8">
                        <li>Home</li>
                        <li>Categories</li>
                        <li>About</li>
                        <li>Contact Us</li>
                    </ul>
                </div>

                <div className="flex items-center gap-[40px] text-gray-700">
                    <Search className="w-6 h-6 cursor-pointer hover:text-blue-500" />
                    <Heart className="w-6 h-6 cursor-pointer hover:text-red-500" />
                    <User className="w-6 h-6 cursor-pointer hover:text-green-500" />
                </div>
            </div>
        </>
    )
}

export default Navbar
