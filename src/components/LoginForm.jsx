import React, { useState } from "react";

const LoginForm = ({ onClose }) => {
  const [isSignIn, setIsSignIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false); // Admin/User toggle
  const [userDetails, setUserDetails] = useState({
    userName: "",
    Email: "",
    Password: "",
    PhoneNo: "",
  });

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-50">
      <div
        className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg border border-orange-500 relative"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-black font-bold text-xl hover:text-orange-500"
        >
          ✕
        </button>

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-orange-500 mb-6">
          Tasty Bites
        </h1>

        {/* Admin/User Toggle */}
        <div className="flex justify-center items-center gap-4 mb-4 text-black font-semibold">
          <button
            className={`px-4 py-2 rounded ${!isAdmin ? "bg-orange-500 text-white" : "bg-white text-black border border-orange-500"}`}
            onClick={() => setIsAdmin(false)}
          >
            User
          </button>
          <span className="text-black font-bold">or</span>
          <button
            className={`px-4 py-2 rounded ${isAdmin ? "bg-orange-500 text-white" : "bg-white text-black border border-orange-500"}`}
            onClick={() => setIsAdmin(true)}
          >
            Admin
          </button>
        </div>

        {/* Create Account / Sign In Toggle */}
        <div className="flex justify-center items-center gap-4 mb-6 text-black font-semibold">
          <div
            className={`px-4 py-2 rounded ${!isSignIn ? "bg-orange-500 text-white" : "bg-white text-black border border-orange-500"}`}
            onClick={() => setIsSignIn(false)}
          >
            Create Account
          </div>
          <span className="text-black font-bold">or</span>
          <div 
            className={`px-4 py-2 rounded ${isSignIn ? "bg-orange-500 text-white" : "bg-white text-black border border-orange-500"}`}
            onClick={() => setIsSignIn(true)}
          >
            Sign In
          </div>
        </div>

        {/* Form */}
        {!isSignIn ? (
          <form className="space-y-3">
            <input
              type="text"
              placeholder={`${isAdmin ? "Admin" : "User"} Name`}
              className="w-full p-2 border border-orange-500 rounded text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={userDetails.userName}
              onChange={(e) => setUserDetails({ ...userDetails, userName: e.target.value })}
            />
            <input
              type="text"
              placeholder="Email"
              className="w-full p-2 border border-orange-500 rounded text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={userDetails.Email}
              onChange={(e) => setUserDetails({ ...userDetails, Email: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-2 border border-orange-500 rounded text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={userDetails.Password}
              onChange={(e) => setUserDetails({ ...userDetails, Password: e.target.value })}
            />
            {!isAdmin && (
              <input
                type="text"
                placeholder="Phone No"
                className="w-full p-2 border border-orange-500 rounded text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={userDetails.PhoneNo}
                onChange={(e) => setUserDetails({ ...userDetails, PhoneNo: e.target.value })}
              />
            )}
            <button
              type="submit"
              className="w-full py-2 bg-orange-500 text-white rounded mt-2 hover:bg-black transition"
            >
              {isAdmin ? "Admin Register" : "Register"}
            </button>
          </form>
        ) : (
          <form className="space-y-3">
            <input
              type="text"
              placeholder={`${isAdmin ? "Admin" : "User"} Name`}
              className="w-full p-2 border border-orange-500 rounded text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={userDetails.userName}
              onChange={(e) => setUserDetails({ ...userDetails, userName: e.target.value })}
            />
            <input
              type="text"
              placeholder="Email"
              className="w-full p-2 border border-orange-500 rounded text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={userDetails.Email}
              onChange={(e) => setUserDetails({ ...userDetails, Email: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-2 border border-orange-500 rounded text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={userDetails.Password}
              onChange={(e) => setUserDetails({ ...userDetails, Password: e.target.value })}
            />
            <button
              type="submit"
              className="w-full py-2 bg-orange-500 text-white rounded mt-2 hover:bg-black transition"
            >
              {isAdmin ? "Admin Login" : "Login"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginForm;
