import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../data/config'
import ImageModal from './ImageModal'

const CollectionGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const openModal = (product, index) => {
    setSelectedImage(product)
    setSelectedIndex(index)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const goToNext = () => {
    const nextIndex = (selectedIndex + 1) % siteConfig.products.length
    setSelectedIndex(nextIndex)
    setSelectedImage(siteConfig.products[nextIndex])
  }

  const goToPrevious = () => {
    const prevIndex = selectedIndex === 0 ? siteConfig.products.length - 1 : selectedIndex - 1
    setSelectedIndex(prevIndex)
    setSelectedImage(siteConfig.products[prevIndex])
  }

  return (
    <section id="collection" className="py-20 lg:py-32 px-6 lg:px-12 bg-secondary">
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
            Our Collection
          </h2>
          <p className="text-lg md:text-xl text-text/60 max-w-2xl mx-auto">
            Each piece is lovingly handcrafted to protect your phone in style
          </p>
        </motion.div>

        {/* Masonry Gallery */}
        <div className="masonry-grid">
          {siteConfig.products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="masonry-item cursor-pointer group"
              onClick={() => openModal(product, index)}
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500">
                <div className="relative overflow-hidden aspect-[3/4]">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl font-playfair font-semibold mb-1">
                      {product.name}
                    </h3>
                    <p className="text-sm opacity-90">{product.color}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal
          image={selectedImage}
          onClose={closeModal}
          onNext={goToNext}
          onPrevious={goToPrevious}
        />
      )}
    </section>
  )
}

export default CollectionGallery