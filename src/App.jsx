import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import LandingPage from "./components/LandingPage";
import Categories from "./components/Categories";
import Features from "./components/Features";
import Footer from "./Footer";
import Dishes from "./components/Dishes";
import ViewRecipePage from "./components/ViewReceipe"; // ✅ import this
import LoginForm from "./components/LoginForm";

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
          <Route path="/recipe/:id" element={<ViewRecipePage />} />
           <Route path="/login" element={<LoginForm />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;
