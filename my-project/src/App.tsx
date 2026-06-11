import { useState } from 'react'
import Hero from './components/Hero'
import StudioSection from './components/Studiosection'
import Ourwork from './components/Ourwork'  
import GallerySection from './components/Gallerysection'
import ImageBanner from './components/Imagebanner'
import TeamSection from './components/Teamsection'
import Testimonial from './components/Testimonial'
import BlogSection from './components/Blogsection'
import Footer from './components/Footer'
import './App.css'

function App() {

  return (
    <>
       <div id="home"><Hero /></div>
      <div id="projects"><StudioSection /></div>
      <div id="portfolio"><Ourwork /></div>
      <div id="shop"><GallerySection /></div>
      <div id="blog"><BlogSection /></div>
      <div id="landing"><Footer /></div>

      <ImageBanner />
      <TeamSection />
      <Testimonial />
    </>
  )
}

export default App
