import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FaCalendarCheck, FaUserClock } from 'react-icons/fa';

const Hero: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start('visible');
  }, [controls]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  // Effet parallaxe pour l'image d'arrière-plan
  const backgroundImageVariants = {
    initial: { scale: 1.2, y: -20 },
    animate: { 
      scale: 1.1, 
      y: 0,
      transition: { 
        duration: 2.5,
        ease: "easeOut"
      }
    }
  };

  // Animation pour les cartes avantages
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.8 + i * 0.2,
        duration: 0.6,
        ease: "easeOut"
      }
    }),
    hover: {
      y: -5,
      boxShadow: "0 10px 20px rgba(0, 0, 0, 0.1)",
      transition: { duration: 0.3 }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Image d'arrière-plan avec effet parallaxe */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0 w-full h-full"
          variants={backgroundImageVariants}
          initial="initial"
          animate="animate"
        >
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{
              backgroundImage: "url('https://images.pexels.com/photos/7551617/pexels-photo-7551617.jpeg?auto=compress&cs=tinysrgb&w=1600')",
              filter: "brightness(0.5)"
            }}
          />
        </motion.div>
      </div>

      {/* Contenu de la section Hero */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24 pb-12">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          {/* Texte Hero */}
          <motion.div className="text-white space-y-6" variants={itemVariants}>
            <motion.span 
              className="inline-block bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              Services à la personne certifiés
            </motion.span>
            
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              variants={itemVariants}
            >
              Votre bien-être <br />
              <span className="text-blue-400">notre priorité</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-gray-200 max-w-lg"
              variants={itemVariants}
            >
              Des services à domicile de qualité pour vous accompagner au quotidien, avec des intervenants professionnels et attentionnés.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4"
              variants={itemVariants}
            >
              <motion.button
                className="px-8 py-4 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition-colors flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaCalendarCheck className="mr-2" />
                Réserver un service
              </motion.button>
              
              <motion.button
                className="px-8 py-4 bg-white bg-opacity-20 backdrop-blur-sm text-white font-medium rounded-full hover:bg-opacity-30 transition-all flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaUserClock className="mr-2" />
                Comment ça marche
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Cartes avec avantages */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            variants={containerVariants}
          >
            {[
              {
                title: "Réservation simple",
                description: "Planifiez vos services en quelques clics pour un accompagnement immédiat",
                color: "from-blue-500 to-blue-700",
                delay: 0
              },
              {
                title: "Intervenants qualifiés",
                description: "Des professionnels formés et certifiés pour un service de qualité",
                color: "from-green-500 to-green-700", 
                delay: 1
              },
              {
                title: "Service 7j/7",
                description: "Assistance disponible tous les jours selon vos besoins",
                color: "from-purple-500 to-purple-700", 
                delay: 2
              },
              {
                title: "Paiement sécurisé",
                description: "Transactions en ligne entièrement sécurisées et transparentes",
                color: "from-orange-500 to-orange-700", 
                delay: 3
              }
            ].map((card, i) => (
              <motion.div
                key={card.title}
                className={`rounded-2xl p-6 backdrop-blur-md bg-white/10 border border-white/20 shadow-xl overflow-hidden`}
                variants={cardVariants}
                custom={i}
                whileHover="hover"
              >
                <div className={`h-2 w-16 mb-4 rounded-full bg-gradient-to-r ${card.color}`}></div>
                <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                <p className="text-gray-200">{card.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        
        {/* Indicateur de défilement */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <motion.div
            className="w-1 h-16 bg-white/30 rounded-full mx-auto relative overflow-hidden"
            animate={{
              scaleY: [1, 0.3, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            <motion.div 
              className="w-full bg-white absolute top-0 bottom-0"
              animate={{
                y: ["-100%", "100%"]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
          <p className="text-white text-xs mt-2 opacity-70">Défiler pour découvrir</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
