import React from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { siteConfig } from '../data/config'

const Hero = () => {
  const scrollToCollection = () => {
    document
      .getElementById('collection')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-6 lg:px-12 pt-20 relative overflow-hidden">
      
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-accent/20 to-transparent rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-accent/10 to-transparent rounded-full blur-3xl"
      />

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold mb-6 lg:mb-8 leading-tight">
            {siteConfig.tagline}
          </h1>

          <p className="text-xl md:text-2xl lg:text-3xl text-text/70 mb-12 lg:mb-16 max-w-3xl mx-auto leading-relaxed font-light">
            {siteConfig.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToCollection}
              className="w-full sm:w-auto px-10 lg:px-12 py-4 lg:py-5 bg-text text-white rounded-full text-base lg:text-lg font-medium hover:bg-text/90 transition-all duration-300 shadow-lg hover:shadow-2xl"
            >
              View Collection
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                window.open(siteConfig.googleFormUrl, '_blank')
              }
              className="w-full sm:w-auto px-10 lg:px-12 py-4 lg:py-5 bg-white text-text border-2 border-accent rounded-full text-base lg:text-lg font-medium hover:bg-accent/10 transition-all duration-300 shadow-lg hover:shadow-2xl"
            >
              Order Custom Design
            </motion.button>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Hero