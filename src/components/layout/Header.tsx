import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUserCircle, FaSearch, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Effet pour détecter le scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Animation pour le header
  const headerVariants = {
    initial: { backgroundColor: 'rgba(255, 255, 255, 0)', boxShadow: 'none' },
    scrolled: { backgroundColor: 'rgba(255, 255, 255, 0.95)', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }
  };

  // Animation pour les liens du menu
  const menuItemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  // Animation pour le menu mobile
  const mobileMenuVariants = {
    closed: { 
      opacity: 0,
      x: '100%',
      transition: { 
        duration: 0.3,
        ease: "easeInOut"
      } 
    },
    open: { 
      opacity: 1,
      x: 0,
      transition: { 
        duration: 0.3,
        ease: "easeInOut",
        staggerChildren: 0.1,
        delayChildren: 0.2
      } 
    }
  };

  return (
    <motion.header
      className={`fixed w-full z-50 transition-all duration-300`}
      initial="initial"
      animate={isScrolled ? "scrolled" : "initial"}
      variants={headerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-bold text-2xl md:text-3xl text-blue-600">
              Aida<span className="text-blue-800">Dom</span>
            </span>
          </motion.div>

          {/* Menu de navigation - Desktop */}
          <nav className="hidden md:flex space-x-8">
            {['Accueil', 'Services', 'Comment ça marche', 'Témoignages', 'Contact'].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className={`text-sm lg:text-base font-medium hover:text-blue-600 transition-colors relative group ${
                  isScrolled ? 'text-gray-800' : 'text-white'
                }`}
                custom={i}
                variants={menuItemVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.05 }}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </motion.a>
            ))}
          </nav>

          {/* Boutons d'action */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.3 }}
            >
              <button className={`p-2 rounded-full ${isScrolled ? 'bg-gray-100 text-gray-700' : 'bg-white/20 text-white'} hover:bg-blue-100 hover:text-blue-600 transition-colors`}>
                <FaSearch />
              </button>
            </motion.div>

            <motion.button
              className="flex items-center px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaUserCircle className="mr-2" />
              <span>Connexion</span>
            </motion.button>
          </div>

          {/* Bouton Menu Mobile */}
          <div className="md:hidden">
            <motion.button
              className={`p-2 rounded-full ${isScrolled ? 'text-gray-800' : 'text-white'}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-blue-900/95 z-40 flex flex-col pt-20 px-6 md:hidden"
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
          >
            <div className="flex flex-col space-y-6">
              {['Accueil', 'Services', 'Comment ça marche', 'Témoignages', 'Contact'].map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-xl font-medium text-white hover:text-blue-200 py-2 border-b border-blue-800/50"
                  variants={{
                    closed: { opacity: 0, y: -10 },
                    open: { 
                      opacity: 1, 
                      y: 0,
                      transition: { delay: i * 0.1 }
                    }
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </motion.a>
              ))}

              <motion.div
                className="pt-6"
                variants={{
                  closed: { opacity: 0, y: -10 },
                  open: { opacity: 1, y: 0, transition: { delay: 0.5 } }
                }}
              >
                <button className="w-full py-3 rounded-full bg-white text-blue-600 font-medium hover:bg-blue-50">
                  <FaUserCircle className="inline mr-2" />
                  Connexion
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
