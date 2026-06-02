import React from 'react'
import { motion } from 'framer-motion'

const BrandStory = () => {
  return (
    <section id="story" className="py-20 lg:py-32 px-6 lg:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/20.jpeg"
                alt="Crafting process"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/30 to-transparent" />
            </div>
            
            {/* Decorative Element */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-8 -right-8 w-32 h-32 bg-accent/20 rounded-full blur-2xl"
            />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-bold leading-tight">
              Crafted By Hand
            </h2>
            
            <div className="space-y-4 text-lg md:text-xl text-text/70 leading-relaxed">
              <p>
                Every crochet phone cover is carefully handmade using premium yarn 
                and attention to detail. Each piece is unique and designed to add 
                personality and charm to everyday accessories.
              </p>
              
              <p>
                We believe in slow fashion and sustainable practices. Every stitch 
                carries the warmth of handmade craftsmanship, making your phone cover 
                not just a protective accessory, but a piece of wearable art.
              </p>
              
              <p>
                Our designs are inspired by nature, art, and the beauty of everyday 
                moments. We pour love and creativity into every creation.
              </p>
            </div>

            <motion.div
              whileHover={{ x: 10 }}
              className="inline-block mt-8"
            >
              <button 
                onClick={() => window.open(siteConfig.googleFormUrl, '_blank')}
                className="text-lg font-medium text-text hover:text-accent transition-colors duration-300 flex items-center gap-2"
              >
                Start Your Custom Order
                <span>→</span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default BrandStory