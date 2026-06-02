import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { siteConfig } from '../data/config'

const Showcase = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const x = useTransform(scrollYProgress, [0, 1], [0, -100])

  const featured = siteConfig.products.filter(p => p.featured)

  return (
    <section ref={containerRef} className="py-20 lg:py-32 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12 lg:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-bold mb-6">
            Featured Designs
          </h2>
          <p className="text-lg md:text-xl text-text/60 max-w-2xl mx-auto">
            Curated selections from our most beloved creations
          </p>
        </motion.div>
      </div>

      {/* Horizontal Scroll Gallery */}
      <div className="relative">
        <div className="flex gap-6 lg:gap-8 px-6 lg:px-12 overflow-x-auto hide-scrollbar pb-8">
          {featured.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="flex-shrink-0 w-80 lg:w-96"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 lg:p-8">
                  <h3 className="text-2xl lg:text-3xl font-playfair font-bold mb-2">
                    {product.name}
                  </h3>
                  <p className="text-text/60">{product.color}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Showcase