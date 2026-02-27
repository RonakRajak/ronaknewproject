import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ChatbotMessage from './ChatbotMessage';
import ChatbotInput from './ChatbotInput';
import { useChatbot } from '../hooks/useChatbot';

const Chatbot = () => {
  const { messages, sendMessage } = useChatbot();
  const [open, setOpen] = useState(false);

  const toggleOpen = () => setOpen((o) => !o);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-80 h-96 bg-white rounded-xl shadow-lg flex flex-col overflow-hidden text-black"
        >
          <div className="flex-1 p-4 overflow-auto">
            {messages.map((msg, i) => (
              <ChatbotMessage key={i} message={msg} />
            ))}
          </div>
          <ChatbotInput onSend={sendMessage} />
        </motion.div>
      )}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleOpen}
        className="p-4 bg-primary text-white rounded-full shadow-lg"
      >
        💬
      </motion.button>
    </div>
  );
};

export default Chatbot;