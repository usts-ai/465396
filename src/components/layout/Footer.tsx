import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const Footer: React.FC = () => {
  // Animation pour les sections du footer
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
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  // Animation pour les icônes sociales
  const socialIconVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: 0.6 + i * 0.1,
        duration: 0.4,
        type: "spring",
        stiffness: 200
      }
    }),
    hover: {
      y: -3,
      scale: 1.2,
      transition: { duration: 0.2 }
    },
    tap: {
      scale: 0.9
    }
  };

  // Sections du footer
  const footerSections = [
    {
      title: "Services",
      links: ["Aide au ménage", "Aide aux personnes âgées", "Garde d'enfants", "Soutien scolaire", "Jardinage", "Aide administrative"]
    },
    {
      title: "Informations",
      links: ["À propos de nous", "Comment ça marche", "Tarifs et devis", "Nos engagements", "Recrutement", "FAQ"]
    },
    {
      title: "Mentions légales",
      links: ["Conditions générales", "Politique de confidentialité", "Cookies", "Mentions légales", "Accessibilité", "Plan du site"]
    }
  ];

  // Icônes sociales
  const socialIcons = [
    { icon: <FaFacebookF />, link: "#", label: "Facebook" },
    { icon: <FaTwitter />, link: "#", label: "Twitter" },
    { icon: <FaInstagram />, link: "#", label: "Instagram" },
    { icon: <FaLinkedinIn />, link: "#", label: "LinkedIn" }
  ];

  return (
    <footer className="bg-blue-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {/* Logo et informations de contact */}
          <motion.div variants={itemVariants}>
            <h3 className="font-bold text-2xl mb-6">
              Aida<span className="text-blue-300">Dom</span>
            </h3>
            <p className="text-blue-100 mb-6">
              Services à la personne de qualité pour vous accompagner dans votre quotidien. Nous sommes à votre écoute pour tous vos besoins.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-blue-300 mt-1 mr-3" />
                <span>123 Avenue des Services, 75001 Paris</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-blue-300 mr-3" />
                <span>01 23 45 67 89</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-blue-300 mr-3" />
                <span>contact@aidadom.fr</span>
              </li>
            </ul>
          </motion.div>

          {/* Sections de liens */}
          {footerSections.map((section, index) => (
            <motion.div key={section.title} variants={itemVariants}>
              <h4 className="font-semibold text-lg mb-5 text-blue-200">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-blue-100 hover:text-white transition-colors duration-200 block pb-1">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Séparateur */}
        <div className="border-t border-blue-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-blue-200 text-sm">
              © {new Date().getFullYear()} AidaDom. Tous droits réservés.
            </div>

            {/* Réseaux sociaux */}
            <div className="flex space-x-4">
              {socialIcons.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.link}
                  aria-label={item.label}
                  className="bg-blue-800 hover:bg-blue-700 text-blue-200 hover:text-white h-9 w-9 rounded-full flex items-center justify-center transition-colors"
                  custom={i}
                  variants={socialIconVariants}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  whileTap="tap"
                  viewport={{ once: true }}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
