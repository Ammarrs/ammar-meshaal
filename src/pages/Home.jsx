import React from 'react'
import Hero from '../components/Hero/Hero'
import Featured from '../components/FeaturedWork/Featured'
import About from '../components/About/About'
import Toolkit from '../components/Toolkit/Toolkit'
import CTA from '../components/CTA/CTA'

const Home = () => {
  return (
    <div className=''>
      <Hero/>
      <Featured/>
      <About/>
      <Toolkit/>
      <CTA/>
    </div>
  )
}

export default Home