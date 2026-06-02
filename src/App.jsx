import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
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