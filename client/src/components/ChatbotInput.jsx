import React, { useState } from 'react';

const ChatbotInput = ({ onSend }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-2 border-t">
      <input
        className="w-full p-2 rounded-lg border bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
      />
    </form>
  );
};

export default ChatbotInput;