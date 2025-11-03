import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import LandingPage from "./components/LandingPage";
import Categories from "./components/Categories";
import Features from "./components/Features";
import Dishes from "./components/Dishes";
import ViewRecipePage from "./components/ViewReceipe";
import Login from "./Login";
import AdminPanel from "./components/AdminPanel";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Only Login Page - No Navbar or Footer */}
        <Route path="/" element={<Login />} />

        {/* All Other Routes with Navbar & Footer */}
        <Route
          path="*"
          element={
            <>
              <Navbar />
              {/* Main Page Routes */}
              <Routes>
                <Route
                  path="/home"
                  element={
                    <>
                      <LandingPage />
                      <Categories />
                      <Features />
                    </>
                  }
                />
                <Route path="/categories" element={<Categories />} />
                <Route path="/features" element={<Features />} />
                <Route path="/dishes/:category" element={<Dishes />} />
                <Route path="/recipe/:id" element={<ViewRecipePage />} />
                <Route path="/admin" element={<AdminPanel />} />
              </Routes>

              <Footer />
            </>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
