import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { testimonials } from '../../data/testimonials';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fonction pour naviguer vers le témoignage suivant
  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  // Fonction pour naviguer vers le témoignage précédent
  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const testimonialVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 200 : -200,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 200 : -200,
      opacity: 0,
      transition: { duration: 0.5, ease: "easeIn" }
    })
  };

  // Direction pour l'animation
  const [direction, setDirection] = useState(0);

  // Gestion des clics sur les boutons de navigation
  const handleNext = () => {
    setDirection(1);
    nextTestimonial();
  };

  const handlePrev = () => {
    setDirection(-1);
    prevTestimonial();
  };

  return (
    <section id="témoignages" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête de section */}
        <motion.div
          className="max-w-3xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">Témoignages</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Ce que nos clients disent</h2>
          <p className="text-xl text-gray-600">
            Découvrez les expériences vécues par nos clients avec nos services d'aide à la personne.
          </p>
        </motion.div>

        {/* Conteneur de témoignages */}
        <div className="max-w-4xl mx-auto">
          {/* Témoignage actif */}
          <div className="relative px-4">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={testimonialVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="bg-white rounded-2xl shadow-lg p-8 relative"
              >
                {/* Icône de citation */}
                <div className="absolute top-8 left-8 text-blue-100">
                  <FaQuoteLeft size={48} />
                </div>
                
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 relative z-10">
                  {/* Avatar */}
                  <motion.div
                    className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden flex-shrink-0 border-2 border-blue-200"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                  >
                    <img 
                      src={testimonials[currentIndex].avatar} 
                      alt={testimonials[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  
                  {/* Contenu du témoignage */}
                  <div className="flex-grow">
                    {/* Étoiles */}
                    <div className="flex space-x-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ 
                            opacity: 1, 
                            scale: 1,
                            color: i < testimonials[currentIndex].rating ? '#3B82F6' : '#E5E7EB' 
                          }}
                          transition={{ delay: 0.3 + i * 0.1, duration: 0.3 }}
                        >
                          <FaStar 
                            className={i < testimonials[currentIndex].rating ? "text-blue-500" : "text-gray-200"} 
                            size={20} 
                          />
                        </motion.div>
                      ))}
                    </div>
                    
                    {/* Texte du témoignage */}
                    <motion.p 
                      className="text-lg text-gray-700 mb-6 italic"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                    >
                      "{testimonials[currentIndex].content}"
                    </motion.p>
                    
                    {/* Informations sur le client */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.4 }}
                    >
                      <h4 className="text-xl font-bold text-gray-900">{testimonials[currentIndex].name}</h4>
                      <p className="text-blue-600">{testimonials[currentIndex].role}</p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Navigation */}
            <div className="flex justify-center mt-8 space-x-4">
              <motion.button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors shadow-sm"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaChevronLeft />
              </motion.button>
              
              {/* Indicateurs */}
              <div className="flex items-center space-x-2">
                {testimonials.map((_, i) => (
                  <motion.button
                    key={i}
                    className={`w-2 h-2 rounded-full ${i === currentIndex ? 'bg-blue-600 w-6' : 'bg-gray-300'} transition-all`}
                    onClick={() => {
                      setDirection(i > currentIndex ? 1 : -1);
                      setCurrentIndex(i);
                    }}
                    whileHover={{ scale: 1.2 }}
                  />
                ))}
              </div>
              
              <motion.button
                onClick={handleNext}
                className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors shadow-sm"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaChevronRight />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
