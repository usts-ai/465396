import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { services, Service } from '../../data/services';
import { FaArrowRight, FaCalendarAlt, FaClock } from 'react-icons/fa';

const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const categories = ['all', ...Array.from(new Set(services.map(service => service.category)))];

  // Filtrer les services en fonction de la catégorie active
  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(service => service.category === activeCategory);

  // Animation pour le conteneur
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  // Animation pour chaque carte de service
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    },
    hover: {
      y: -10,
      transition: { duration: 0.2 }
    }
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête de section */}
        <motion.div 
          className="max-w-3xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">Nos prestations</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Des services adaptés à vos besoins</h2>
          <p className="text-xl text-gray-600">
            Découvrez notre gamme complète de services à domicile, pensée pour vous simplifier la vie au quotidien.
          </p>
        </motion.div>

        {/* Filtres par catégorie */}
        <motion.div 
          className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category === 'all' ? 'Tous les services' : category}
            </motion.button>
          ))}
        </motion.div>

        {/* Grille de services */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <motion.div
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow relative flex flex-col"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
      }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      {/* Image de service */}
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover transition-transform"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />
        <div className="absolute top-0 left-0 m-3">
          <span className="inline-block bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {service.category}
          </span>
        </div>
      </div>

      {/* Contenu */}
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-900">{service.name}</h3>
          <div className="text-blue-600 font-bold">{service.price}€<span className="text-gray-500 text-sm font-normal">/heure</span></div>
        </div>
        <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <FaClock className="mr-1 text-blue-500" />
            <span>{service.duration}</span>
          </div>
          <div className="flex items-center">
            <FaCalendarAlt className="mr-1 text-blue-500" />
            <span>Disponible 7j/7</span>
          </div>
        </div>

        <motion.button
          className="w-full py-3 bg-white border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors mt-auto group flex items-center justify-center"
          whileHover={{ backgroundColor: "#1e40af", color: "#ffffff" }}
          transition={{ duration: 0.2 }}
        >
          Réserver ce service
          <motion.div
            className="inline-block ml-2"
            initial={{ x: 0 }}
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            <FaArrowRight />
          </motion.div>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Services;
