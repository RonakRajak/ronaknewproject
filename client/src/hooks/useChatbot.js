import { useContext, useEffect } from 'react';
import { ChatContext } from '../context/ChatContext';
import { io } from 'socket.io-client';
import { useAuth } from './useAuth';

let socket;

export const useChatbot = () => {
  const { messages, addMessage } = useContext(ChatContext);
  const { token } = useAuth();

  useEffect(() => {
    // connect explicitly to backend port; Vite proxy does not forward sockets
    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
    socket = io(backendUrl, { transports: ['websocket'] });
    socket.on('connect', () => console.log('socket connected', socket.id));
    socket.on('receiveMessage', (data) => {
      // server may send both the original message and a response, or just a
      // single text field. pick whichever contains the bot's reply and add
      // that as the message so the chat bubble shows the answer instead of
      // echoing the user's text.
      const botReply = data.response || data.message || '';
      console.log('bot reply received', botReply, data);
      addMessage({ message: botReply, from: 'bot' });
    });

    return () => {
      socket.disconnect();
    };
  }, [token]);

  const sendMessage = (message) => {
    addMessage({ message, from: 'user' });
    socket.emit('sendMessage', { token, message });
  };

  return { messages, sendMessage };
};