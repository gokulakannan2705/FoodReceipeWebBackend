import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import LandingPage from "./components/LandingPage";
import Categories from "./components/Categories";
import Features from "./components/Features";
import Footer from "./Footer";
import Dishes from "./components/Dishes";

const App = () => {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <LandingPage />
                <Categories />
                <Features />
              </>
            }
          />
          <Route path="/dishes/:category" element={<Dishes />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;
