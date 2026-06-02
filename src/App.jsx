import React from 'react'
import Header from './components/header'
import Hero from './components/hero'
import CollectionGallery from './components/CollectionGallery'
import BrandStory from './components/BrandStory'
import Features from './components/Features'
import Showcase from './components/Showcase'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <CollectionGallery />
      <BrandStory />
      <Features />
      <Showcase />
      <CTA />
      <Footer />
    </div>
  )
}

export default App