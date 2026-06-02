import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const ImageModal = ({ image, onClose, onNext, onPrevious }) => {
  
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'ArrowLeft') onPrevious()
    }
    
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [onClose, onNext, onPrevious])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Close Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          onClick={onClose}
          className="absolute top-6 right-6 z-50 bg-white/10 backdrop-blur-md rounded-full p-3 hover:bg-white/20 transition-all duration-300"
        >
          <X className="text-white" size={28} />
        </motion.button>

        {/* Previous Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          onClick={(e) => {
            e.stopPropagation()
            onPrevious()
          }}
          className="absolute left-6 z-50 bg-white/10 backdrop-blur-md rounded-full p-3 hover:bg-white/20 transition-all duration-300"
        >
          <ChevronLeft className="text-white" size={28} />
        </motion.button>

        {/* Next Button */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          onClick={(e) => {
            e.stopPropagation()
            onNext()
          }}
          className="absolute right-6 z-50 bg-white/10 backdrop-blur-md rounded-full p-3 hover:bg-white/20 transition-all duration-300"
        >
          <ChevronRight className="text-white" size={28} />
        </motion.button>

        {/* Image Container */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="relative">
            <img
              src={image.image}
              alt={image.name}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
          </div>
          
          <div className="p-8 bg-gradient-to-t from-white to-transparent">
            <h3 className="text-4xl font-playfair font-bold mb-2">
              {image.name}
            </h3>
            <p className="text-xl text-text/60">{image.color}</p>
            <p className="mt-4 text-text/70">
              Handcrafted with premium yarn and attention to detail
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default ImageModal