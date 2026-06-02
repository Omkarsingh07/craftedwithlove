import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag } from 'lucide-react'
import { siteConfig } from '../data/config'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  const navItems = [
    { label: 'Collection', id: 'collection' },
    { label: 'Story', id: 'story' },
    { label: 'Contact', id: 'contact' }
  ]

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <motion.div 
  className="flex items-center gap-3"
  whileHover={{ scale: 1.02 }}
>
  <img 
    src="/images/16.png" 
    alt={siteConfig.brandName}
    className="w-20 h-20 object-contain"
  />
</motion.div>

            {/* Brand Name - Center */}
            <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:block">
              <h1 className="text-2xl lg:text-3xl font-playfair font-bold tracking-tight">
                {siteConfig.brandName}
              </h1>
            </div>

            {/* Desktop Navigation & CTA */}
            <div className="hidden md:flex items-center gap-8">
              <nav className="flex gap-8">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm font-medium text-text hover:text-accent transition-colors duration-300"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open(siteConfig.googleFormUrl, '_blank')}
                className="px-6 py-2.5 bg-text text-white rounded-full text-sm font-medium hover:bg-text/90 transition-all duration-300 flex items-center gap-2"
              >
                <ShoppingBag size={16} />
                Order Now
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white md:hidden"
            style={{ top: '80px' }}
          >
            <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
              <h2 className="text-3xl font-playfair font-bold mb-8">
                {siteConfig.brandName}
              </h2>
              
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => scrollToSection(item.id)}
                  className="text-2xl font-playfair text-text hover:text-accent transition-colors"
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  window.open(siteConfig.googleFormUrl, '_blank')
                  setMobileMenuOpen(false)
                }}
                className="mt-8 px-10 py-4 bg-text text-white rounded-full text-lg font-medium flex items-center gap-2"
              >
                <ShoppingBag size={20} />
                Order Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Header