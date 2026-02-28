import React, { useState, useRef } from "react";

const ChatbotInput = ({ onSend }) => {
  const [text, setText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  // 🎤 VOICE TO TEXT
  const handleVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition not supported in Chrome");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN"; // Hindi bolo → English alphabets me likhega
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      let transcript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      if (transcript.trim()) {
        setText(transcript);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.start();
    recognitionRef.current = recognition;
  };

  // send message
  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSend(text);
      setText("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-2 border-t flex items-center gap-2"
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
        className="flex-1 p-2 rounded border bg-white text-black"
      />

      <button
        type="button"
        onClick={handleVoice}
        className={`p-2 rounded-full ${
          isListening ? "bg-red-500 text-white" : "bg-gray-300"
        }`}
      >
        🎤
      </button>

      <button
        type="submit"
        className="px-4 py-2 rounded bg-green-500 text-white"
      >
        Send
      </button>
    </form>
  );
};

export default ChatbotInput;