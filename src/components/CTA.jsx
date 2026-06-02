import React from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../data/config'

const CTA = () => {
  return (
    <section id="contact" className="py-32 lg:py-40 px-6 lg:px-12 bg-gradient-to-br from-secondary via-background to-secondary relative overflow-hidden">
      
      {/* Decorative Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
      />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-bold mb-6 lg:mb-8 leading-tight">
            Found a design you love?
          </h2>
          
          <p className="text-xl md:text-2xl lg:text-3xl text-text/70 mb-12 lg:mb-16 max-w-3xl mx-auto leading-relaxed font-light">
            Place a custom order and let us create something beautiful for you.
          </p>

          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open(siteConfig.googleFormUrl, '_blank')}
            className="px-12 lg:px-16 py-5 lg:py-6 bg-text text-white rounded-full text-xl lg:text-2xl font-medium hover:bg-text/90 transition-all duration-300 shadow-2xl hover:shadow-3xl"
          >
            Order Now
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-8 text-text/50 text-sm lg:text-base"
          >
            Custom designs typically take 3-5 business days
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA