import { useContext, useEffect, useRef } from "react";
import { ChatContext } from "../context/ChatContext";
import { io } from "socket.io-client";
import { useAuth } from "./useAuth";

let socket;

export const useChatbot = () => {
  const { messages, addMessage } = useContext(ChatContext);
  const { token } = useAuth();

  // ⭐ store last user message
  const lastUserMessage = useRef("");

  // 🔊 TEXT TO SPEECH
  const speakText = (text) => {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find((v) => v.name.includes("Google UK English Female")) ||
      voices.find((v) => v.lang === "en-US") ||
      voices[0];

    if (preferredVoice) utterance.voice = preferredVoice;

    utterance.rate = 0.9;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
  };

  // ⭐ SMART VOICE RESPONSE (topic based)
  const generateVoiceReply = (userQuestion, botReply) => {
    return `You asked about ${userQuestion}. ${botReply}. 
    Let me explain briefly. ${botReply}`;
  };

  useEffect(() => {
    const backendUrl =
      import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

    socket = io(backendUrl, { transports: ["websocket"] });

    socket.on("connect", () =>
      console.log("socket connected", socket.id)
    );

    socket.on("receiveMessage", (data) => {
      const botReply = data.response || data.message || "";

      // chat me text show
      addMessage({ message: botReply, from: "bot" });

      // voice me topic based explanation
      const voiceReply = generateVoiceReply(
        lastUserMessage.current,
        botReply
      );

      speakText(voiceReply);
    });

    return () => socket.disconnect();
  }, [token]);

  // user message send
  const sendMessage = (message) => {
    lastUserMessage.current = message; // store user question
    addMessage({ message, from: "user" });
    socket.emit("sendMessage", { token, message });
  };

  return { messages, sendMessage };
};