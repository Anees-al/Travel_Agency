import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Questions from '../components/Questions'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div className='flex flex-col'>
      <Navbar/>
      <Hero/>
      <Features/>
      <Questions/>
      <Footer/>
    </div>
  )
}

export default Home
