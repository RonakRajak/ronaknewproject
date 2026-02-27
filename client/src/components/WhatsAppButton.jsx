import React from 'react';
import { motion } from 'framer-motion';

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/918305942751"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-60"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="bg-green-500 p-4 rounded-full shadow-lg text-white text-2xl"
      >
        📱
      </motion.div>
    </a>
  );
};

export default WhatsAppButton;