import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles, Award } from 'lucide-react'

const features = [
  {
    icon: Heart,
    title: 'Handmade',
    description: 'Each piece is lovingly crafted by hand with care and attention to every detail'
  },
  {
    icon: Sparkles,
    title: 'Unique Designs',
    description: 'One-of-a-kind patterns that you won\'t find anywhere else in the world'
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'We use only the finest yarns and materials to ensure lasting beauty'
  }
]

const Features = () => {
  return (
    <section className="py-20 lg:py-32 px-6 lg:px-12 bg-secondary">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-24"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-bold mb-6">
            Why Choose Us
          </h2>
          <p className="text-lg md:text-xl text-text/60 max-w-2xl mx-auto">
            Quality, creativity, and passion in every stitch
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-3xl p-8 lg:p-10 shadow-md hover:shadow-2xl transition-all duration-500"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-accent/20 to-accent/5 rounded-full flex items-center justify-center mb-6"
              >
                <feature.icon className="w-8 h-8 lg:w-10 lg:h-10 text-text" strokeWidth={1.5} />
              </motion.div>
              
              <h3 className="text-2xl lg:text-3xl font-playfair font-bold mb-4">
                {feature.title}
              </h3>
              
              <p className="text-base lg:text-lg text-text/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features