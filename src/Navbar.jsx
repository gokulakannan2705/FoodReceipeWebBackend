import React, { useState } from "react";
import { Search, Heart, User } from "lucide-react";
import LoginRegisterForm from "./components/LoginForm";

const Navbar = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <div className="flex justify-between items-center shadow-sm px-[100px] py-4">
        <div className="flex items-center gap-2">
          <h2 className="bg-orange-500 text-white p-2 text-lg font-bold rounded-full">
            TB
          </h2>
          <p className="text-2xl font-bold">Tasty Bites</p>
        </div>

        <div className="font-medium text-[16px]">
          <ul className="flex items-center gap-8">
            <li>Home</li>
            <li>Categories</li>
            <li>About</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div className="flex items-center gap-6 text-gray-700">
          <Search className="w-6 h-6 cursor-pointer hover:text-blue-500" />
          <Heart className="w-6 h-6 cursor-pointer hover:text-red-500" />
          <User
            className="w-6 h-6 cursor-pointer hover:text-green-500"
            onClick={() => setShowLogin(true)}
          />
        </div>
      </div>

      {showLogin && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setShowLogin(false)} // click outside closes
        >
          <LoginRegisterForm onClose={() => setShowLogin(false)} />
        </div>
      )}
    </>
  );
};

export default Navbar;
