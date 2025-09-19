import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaUser, FaPaperPlane } from 'react-icons/fa';

const Contact: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  // Informations de contact
  const contactInfo = [
    { 
      icon: <FaPhone />, 
      title: 'Téléphone', 
      details: '01 23 45 67 89', 
      subDetails: 'Du lundi au vendredi, 8h-19h' 
    },
    { 
      icon: <FaEnvelope />, 
      title: 'Email', 
      details: 'contact@aidadom.fr', 
      subDetails: 'Réponse sous 24h' 
    },
    { 
      icon: <FaMapMarkerAlt />, 
      title: 'Adresse', 
      details: '123 Avenue des Services, 75001 Paris', 
      subDetails: 'Métro : Concorde (ligne 1, 8, 12)' 
    },
    { 
      icon: <FaClock />, 
      title: 'Horaires', 
      details: 'Lundi - Vendredi: 8h-19h', 
      subDetails: 'Week-end: 9h-18h' 
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête de section */}
        <motion.div
          className="max-w-3xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">Contact</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Besoin d'aide ?</h2>
          <p className="text-xl text-gray-600">
            Notre équipe est à votre disposition pour répondre à toutes vos questions et vous accompagner dans vos démarches.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Formulaire de contact */}
            <motion.div
              className="bg-gray-50 rounded-2xl p-8 shadow-sm"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              <motion.h3 
                className="text-2xl font-bold text-gray-900 mb-6"
                variants={itemVariants}
              >
                Envoyez-nous un message
              </motion.h3>

              <form className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <motion.div variants={itemVariants}>
                    <label className="block text-gray-700 font-medium mb-1.5" htmlFor="name">
                      Nom complet
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                        <FaUser />
                      </div>
                      <input
                        type="text"
                        id="name"
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-white"
                        placeholder="Votre nom"
                      />
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label className="block text-gray-700 font-medium mb-1.5" htmlFor="email">
                      Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                        <FaEnvelope />
                      </div>
                      <input
                        type="email"
                        id="email"
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-white"
                        placeholder="votre.email@exemple.com"
                      />
                    </div>
                  </motion.div>
                </div>

                <motion.div variants={itemVariants}>
                  <label className="block text-gray-700 font-medium mb-1.5" htmlFor="subject">
                    Sujet
                  </label>
                  <select
                    id="subject"
                    className="block w-full py-3 px-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    <option value="">Choisir un sujet</option>
                    <option value="devis">Demande de devis</option>
                    <option value="info">Renseignements</option>
                    <option value="reclamation">Réclamation</option>
                    <option value="recrutement">Recrutement</option>
                    <option value="autre">Autre</option>
                  </select>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-gray-700 font-medium mb-1.5" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="block w-full py-3 px-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-white"
                    placeholder="Votre message..."
                  ></textarea>
                </motion.div>

                <motion.div 
                  variants={itemVariants}
                  className="flex items-center"
                >
                  <input
                    type="checkbox"
                    id="consent"
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded"
                  />
                  <label htmlFor="consent" className="ml-2 text-gray-600 text-sm">
                    J'accepte que mes données soient utilisées pour traiter ma demande conformément à la politique de confidentialité
                  </label>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <motion.button
                    type="button"
                    className="w-full py-3.5 px-6 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FaPaperPlane className="mr-2" /> Envoyer le message
                  </motion.button>
                </motion.div>
              </form>
            </motion.div>

            {/* Informations de contact */}
            <div>
              <motion.div
                className="bg-blue-600 rounded-2xl p-8 text-white shadow-lg overflow-hidden relative h-full"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                {/* Forme décorative */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500 rounded-full opacity-20 transform translate-x-10 -translate-y-10"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-700 rounded-full opacity-20 transform -translate-x-10 translate-y-10"></div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-8">Nos coordonnées</h3>

                  {/* Liste des informations de contact */}
                  <motion.div
                    className="space-y-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                  >
                    {contactInfo.map((info, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start"
                        variants={itemVariants}
                        custom={index}
                      >
                        <div className="bg-white bg-opacity-20 rounded-full p-3 mr-4 flex-shrink-0">
                          <span className="text-white text-lg">{info.icon}</span>
                        </div>
                        <div>
                          <h4 className="text-lg font-medium text-white mb-1">{info.title}</h4>
                          <p className="text-blue-100 font-medium">{info.details}</p>
                          <p className="text-blue-200 text-sm">{info.subDetails}</p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Carte intégrée */}
                  <motion.div
                    className="mt-8 rounded-lg overflow-hidden h-48 sm:h-64 shadow-lg border-2 border-white border-opacity-20"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  >
                    <div className="relative w-full h-full bg-blue-200 flex items-center justify-center">
                      <div className="text-blue-800 text-center p-4">
                        <FaMapMarkerAlt className="text-3xl mx-auto mb-2" />
                        <p className="font-medium">Carte interactive</p>
                        <p className="text-sm">(Image de carte placée ici)</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
