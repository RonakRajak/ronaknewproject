import React from 'react';

const Footer = () => (
  <footer className="py-6 bg-gray-100 dark:bg-gray-800 text-center mt-auto">
    <p className="text-sm">&copy; {new Date().getFullYear()} SaaS Chatbot Platform</p>
  </footer>
);

export default Footer;