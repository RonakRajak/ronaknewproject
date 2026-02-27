import React from 'react';
import { motion } from 'framer-motion';

const ChatbotMessage = ({ message }) => {
  const isUser = message.from === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 50 : -50 }}
      animate={{ opacity: 1, x: 0 }}
      className={`mb-2 flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`px-3 py-2 rounded-lg max-w-xs ${
          isUser
            ? 'bg-primary text-white'
            : 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-600'
        }`}
      >
        <p>{message.message || message.response}</p>
        <span className="text-xs text-gray-500">
          {message.createdAt && new Date(message.createdAt).toLocaleTimeString()}
        </span>
      </div>
    </motion.div>
  );
};

export default ChatbotMessage;