import React from 'react'
import Navbar from './Navbar'
import LandingPage from './components/LandingPage'
import Categories from './components/Categories'
import Features from './components/Features'
import Footer from './Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <main>
        <LandingPage />
        <Categories />
        <Features />
      </main>
      <Footer />
    </div>
  )
}

export default App
