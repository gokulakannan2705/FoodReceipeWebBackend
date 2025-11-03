import React, { useState } from "react";

const LoginForm = ({ onClose }) => {
  const [isSignIn, setIsSignIn] = useState(false); // Toggle Sign In / Register
  const [isAdmin, setIsAdmin] = useState(false);   // Toggle User / Admin
  const [userDetails, setUserDetails] = useState({
    userName: "",
    Email: "",
    Password: "",
    PhoneNo: "",
  });

  // REGISTER
  const handleRegister = (e) => {
    e.preventDefault();

    const { userName, Email, Password, PhoneNo } = userDetails;
    if (!userName || !Email || !Password) {
      alert("Please fill all required fields");
      return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email exists
    if (users.find(u => u.Email.toLowerCase() === Email.toLowerCase() && u.isAdmin === isAdmin)) {
      alert("Email already registered. Please login.");
      return;
    }

    // Save new user
    users.push({
      userName,
      Email: Email.toLowerCase(),
      Password,
      PhoneNo: !isAdmin ? PhoneNo : "",
      isAdmin
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful! Please login.");
    setIsSignIn(true);
    setUserDetails({ userName: "", Email: "", Password: "", PhoneNo: "" });
  };

  // LOGIN
  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      u =>
        u.Email.toLowerCase() === userDetails.Email.toLowerCase() &&
        u.Password === userDetails.Password &&
        u.isAdmin === isAdmin
    );

    if (user) {
      // Save login info
      localStorage.setItem("userEmail", user.Email);
      localStorage.setItem("userName", user.userName);

      // Trigger Navbar update
      window.dispatchEvent(new Event("storage"));

      alert(`Welcome ${user.userName}`);
      setUserDetails({ userName: "", Email: "", Password: "", PhoneNo: "" });
      onClose();
    } else {
      alert("Invalid credentials. Check Email, Password, and User/Admin toggle.");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-50">
      <div
        className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg border border-orange-500 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => { 
            onClose(); 
            setUserDetails({ userName: "", Email: "", Password: "", PhoneNo: "" });
          }}
          className="absolute top-3 right-3 text-black font-bold text-xl hover:text-orange-500"
        >
          ✕
        </button>

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-orange-500 mb-6">Tasty Bites</h1>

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
          <form className="space-y-3" onSubmit={handleRegister}>
            <input
              type="text"
              placeholder={`${isAdmin ? "Admin" : "User"} Name`}
              className="w-full p-2 border border-orange-500 rounded"
              value={userDetails.userName}
              onChange={(e) => setUserDetails({ ...userDetails, userName: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 border border-orange-500 rounded"
              value={userDetails.Email}
              onChange={(e) => setUserDetails({ ...userDetails, Email: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-2 border border-orange-500 rounded"
              value={userDetails.Password}
              onChange={(e) => setUserDetails({ ...userDetails, Password: e.target.value })}
            />
            {!isAdmin && (
              <input
                type="text"
                placeholder="Phone No"
                className="w-full p-2 border border-orange-500 rounded"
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
          <form className="space-y-3" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 border border-orange-500 rounded"
              value={userDetails.Email}
              onChange={(e) => setUserDetails({ ...userDetails, Email: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-2 border border-orange-500 rounded"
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
