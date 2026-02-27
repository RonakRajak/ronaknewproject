import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => (
  <motion.div
    className="fixed inset-0 flex items-center justify-center bg-white/75 dark:bg-gray-800/75 z-50"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <motion.div
      className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full"
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1 }}
    />
  </motion.div>
);

export default Loader;