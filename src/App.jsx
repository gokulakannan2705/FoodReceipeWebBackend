import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import LandingPage from "./components/LandingPage";
import Categories from "./components/Categories";
import Features from "./components/Features";
import Footer from "./Footer";
import Dishes from "./components/Dishes";
import ViewRecipePage from "./components/ViewReceipe";
import LoginForm from "./components/LoginForm";
import Login from "./Login";

const App = () => {
  return (
    <Router>
      {/* Navbar and Footer should appear on every page except Login */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/home"
          element={
            <>
              <Navbar />
              <LandingPage />
              <Categories />
              <Features />
              <Footer />
            </>
          }
        />
        <Route
          path="/dishes/:category"
          element={
            <>
              <Navbar />
              <Dishes />
              <Footer />
            </>
          }
        />
        <Route
          path="/recipe/:id"
          element={
            <>
              <Navbar />
              <ViewRecipePage />
              <Footer />
            </>
          }
        />
        <Route
          path="/login"
          element={
            <>
              <Navbar />
              <LoginForm />
              <Footer />
            </>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
