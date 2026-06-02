import React from 'react'
import { motion } from 'framer-motion'
import { Instagram, MessageCircle, Mail, Phone, ShoppingBag } from 'lucide-react'
import { siteConfig } from '../data/config'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-footer py-16 lg:py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img 
  src="/images/16.png" 
  alt={siteConfig.brandName}
  className="w-12 h-12 object-contain"
/>
              <h3 className="text-3xl font-playfair font-bold">
                {siteConfig.brandName}
              </h3>
            </div>
            <p className="text-text/70 text-lg leading-relaxed max-w-md mb-8">
              Handcrafted crochet phone covers made with love, creativity, and premium materials. Each piece is unique and designed to add charm to your everyday accessories.
            </p>
            
            {/* Order Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open(siteConfig.googleFormUrl, '_blank')}
              className="px-8 py-3 bg-text text-white rounded-full font-medium hover:bg-text/90 transition-all duration-300 flex items-center gap-2"
            >
              <ShoppingBag size={18} />
              Order Now
            </motion.button>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-playfair font-semibold mb-6">Contact</h4>
            <div className="space-y-4">
              <a 
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-3 text-text/70 hover:text-accent transition-colors group"
              >
                <Phone size={20} className="group-hover:scale-110 transition-transform" />
                <span>{siteConfig.contact.phone}</span>
              </a>
              <a 
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 text-text/70 hover:text-accent transition-colors group"
              >
                <Mail size={20} className="group-hover:scale-110 transition-transform" />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-xl font-playfair font-semibold mb-6">Follow Us</h4>
            <div className="space-y-4">
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-text/70 hover:text-accent transition-colors group"
              >
                <Instagram size={20} className="group-hover:scale-110 transition-transform" />
                <span>Instagram</span>
              </a>
              <a
                href={siteConfig.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-text/70 hover:text-accent transition-colors group"
              >
                <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-text/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-text/50 text-sm text-center md:text-left">
              © {currentYear} {siteConfig.brandName}. All rights reserved.
            </p>
            <p className="text-text/50 text-sm text-center md:text-right">
              Handcrafted with ❤️ and creativity
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer