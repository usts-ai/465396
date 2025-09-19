import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendar, FaUserCheck, FaHome, FaThumbsUp } from 'react-icons/fa';

const HowItWorks: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  // Étapes du processus
  const steps = [
    {
      icon: <FaCalendar size={32} />,
      title: 'Réservez un service',
      description: 'Choisissez le service qui vous intéresse et sélectionnez une date et une heure qui vous conviennent.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: <FaUserCheck size={32} />,
      title: 'Validation de votre demande',
      description: 'Nous confirmons votre demande et vous proposons un intervenant qualifié correspondant à vos besoins.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: <FaHome size={32} />,
      title: 'Intervention à domicile',
      description: "L'intervenant se présente chez vous à l'heure convenue et effectue le service demandé avec professionnalisme.",
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: <FaThumbsUp size={32} />,
      title: 'Paiement et évaluation',
      description: 'Une fois le service effectué, vous réglez en ligne et pouvez évaluer la prestation.',
      color: 'from-orange-400 to-orange-600'
    }
  ];

  return (
    <section id="comment-ça-marche" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête de section */}
        <motion.div
          className="max-w-3xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">Processus simple</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Comment ça marche ?</h2>
          <p className="text-xl text-gray-600">
            Notre processus en 4 étapes simples pour vous faciliter l'accès à nos services à domicile.
          </p>
        </motion.div>

        {/* Étapes du processus */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative"
              variants={itemVariants}
            >
              {/* Ligne de connexion entre les étapes */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-1/2 w-full h-1 bg-gray-200">
                  <motion.div
                    className="absolute inset-0 bg-blue-600 origin-left"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                  />
                </div>
              )}

              {/* Contenu de l'étape */}
              <div className="bg-white rounded-xl p-6 text-center relative z-10">
                {/* Icône avec cercle et gradient */}
                <div className="mb-6 mx-auto">
                  <div className={`h-20 w-20 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-lg mx-auto transform transition-transform hover:scale-110`}>
                    {step.icon}
                  </div>
                  <div className="absolute top-20 left-1/2 transform -translate-x-1/2 bg-white text-blue-600 font-bold rounded-full w-8 h-8 flex items-center justify-center border-2 border-blue-600">
                    {index + 1}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>

                {/* Animation de pulse pour indiquer le processus actif */}
                <motion.div
                  className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-30 z-0 blur-sm"
                  animate={{
                    opacity: [0.1, 0.2, 0.1],
                    scale: [0.99, 1.01, 0.99],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut"
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bannière CTA */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12">
            <div className="mb-6 md:mb-0 md:mr-8 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-3">Prêt à simplifier votre quotidien ?</h3>
              <p className="text-blue-100 text-lg max-w-xl">
                Réservez votre premier service dès aujourd'hui et bénéficiez de 15% de réduction avec le code <span className="font-bold text-white">BIENVENUE</span>
              </p>
            </div>
            <motion.button
              className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full shadow-md hover:shadow-lg transform transition-all whitespace-nowrap"
              whileHover={{ scale: 1.05, backgroundColor: "#f8fafc" }}
              whileTap={{ scale: 0.98 }}
            >
              Réserver maintenant
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
