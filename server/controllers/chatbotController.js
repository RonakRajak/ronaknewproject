import Chat from '../models/Chat.js';
import axios from 'axios';

const memoryChats = [];

export const handleChat = async (req, res) => {
  const { message } = req.body;

  // fallback helper (same list as socket handler) in case OpenAI isn't
  // reachable or API key isn't provided.
  const getFallback = (msg) => {
    const fallbacks = [
      { keywords: ['price', 'cost', 'pricing'], reply: 'Our pricing information is available on the website.' },
      { keywords: ['service', 'services', 'offer'], reply: 'We offer chatbot automation and WhatsApp integration.' },
      { keywords: ['hello', 'hi', 'hey', 'greetings'], reply: 'Hello! Welcome to our learning platform. How can I help you today?' },
      { keywords: ['thanks', 'thank you', 'appreciate'], reply: "You're welcome! Feel free to ask anything else." },
      { keywords: ['course', 'courses', 'how many courses'], reply: 'We offer various courses including Web Development, Mobile App Development, Data Science, Machine Learning, and Cloud Computing. How can I help you choose?' },
      { keywords: ['web development', 'web', 'html', 'css', 'javascript'], reply: 'Our Web Development course covers HTML, CSS, JavaScript, React, and Node.js. Duration is 3 months. Interested?' },
      { keywords: ['data science', 'data', 'analytics'], reply: 'Data Science course includes Python, SQL, Statistics, and Machine Learning. It\'s a 4-month intensive program.' },
      { keywords: ['machine learning', 'ml', 'ai', 'artificial'], reply: 'Machine Learning course teaches AI concepts, algorithms, neural networks, and deep learning. Perfect for data enthusiasts!' },
      { keywords: ['mobile', 'app', 'android', 'ios'], reply: 'Our Mobile App Development course covers React Native and Flutter. Build iOS and Android apps in 3 months.' },
      { keywords: ['duration', 'how long', 'time'], reply: 'Course duration varies from 1-4 months depending on the course. Most courses are part-time friendly.' },
      { keywords: ['certificate', 'certification'], reply: 'Yes! All students receive a verified certificate upon completion of the course.' },
      { keywords: ['fee', 'cost', 'payment'], reply: 'Fee details vary by course. Please contact us or check the website for specific pricing.' },
      { keywords: ['enrollment', 'join', 'register', 'signup'], reply: 'You can register on our website by clicking the Register button. It takes just 2 minutes!' },
      { keywords: ['instructor', 'teacher', 'mentor', 'trainer'], reply: 'Our instructors are industry experts with 5+ years of experience. They provide one-on-one guidance.' },
      { keywords: ['placement', 'job', 'career'], reply: 'We have a dedicated placement team helping students find jobs in top companies.' },
      { keywords: ['discount', 'offer', 'promo'], reply: 'We offer discounts for early bird registrations and group enrollments. Check our current offers!' },
      { keywords: ['contact', 'support', 'help'], reply: 'You can reach us via WhatsApp, email, or our contact form. Our team responds within 24 hours.' },
    ];
    const lower = msg.toLowerCase();
    const found = fallbacks.find(f => f.keywords.some(k => lower.includes(k)));
    return found ? found.reply : 'I am here to help!';
  };

  try {
    let responseText = '';
    if (process.env.OPENAI_API_KEY) {
      const openaiRes = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: message }]
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
          }
        }
      );
      responseText = openaiRes.data.choices[0].message.content;
    } else {
      // simple keyword-response list for automatic replies
      const fallbacks = [
        { keywords: ['price', 'cost', 'pricing'], reply: 'Our pricing information is available on the website.' },
        { keywords: ['service', 'services', 'offer'], reply: 'We offer chatbot automation and WhatsApp integration.' },
        { keywords: ['hello', 'hi', 'hey', 'greetings'], reply: 'Hello! Welcome to our learning platform. How can I help you today?' },
        { keywords: ['thanks', 'thank you', 'appreciate'], reply: "You're welcome! Feel free to ask anything else." },
        { keywords: ['course', 'courses', 'how many courses'], reply: 'We offer various courses including Web Development, Mobile App Development, Data Science, Machine Learning, and Cloud Computing. How can I help you choose?' },
        { keywords: ['web development', 'web', 'html', 'css', 'javascript'], reply: 'Our Web Development course covers HTML, CSS, JavaScript, React, and Node.js. Duration is 3 months. Interested?' },
        { keywords: ['data science', 'data', 'analytics'], reply: 'Data Science course includes Python, SQL, Statistics, and Machine Learning. It\'s a 4-month intensive program.' },
        { keywords: ['machine learning', 'ml', 'ai', 'artificial'], reply: 'Machine Learning course teaches AI concepts, algorithms, neural networks, and deep learning. Perfect for data enthusiasts!' },
        { keywords: ['mobile', 'app', 'android', 'ios'], reply: 'Our Mobile App Development course covers React Native and Flutter. Build iOS and Android apps in 3 months.' },
        { keywords: ['duration', 'how long', 'time'], reply: 'Course duration varies from 1-4 months depending on the course. Most courses are part-time friendly.' },
        { keywords: ['certificate', 'certification'], reply: 'Yes! All students receive a verified certificate upon completion of the course.' },
        { keywords: ['fee', 'cost', 'payment'], reply: 'Fee details vary by course. Please contact us or check the website for specific pricing.' },
        { keywords: ['enrollment', 'join', 'register', 'signup'], reply: 'You can register on our website by clicking the Register button. It takes just 2 minutes!' },
        { keywords: ['instructor', 'teacher', 'mentor', 'trainer'], reply: 'Our instructors are industry experts with 5+ years of experience. They provide one-on-one guidance.' },
        { keywords: ['placement', 'job', 'career'], reply: 'We have a dedicated placement team helping students find jobs in top companies.' },
        { keywords: ['discount', 'offer', 'promo'], reply: 'We offer discounts for early bird registrations and group enrollments. Check our current offers!' },
        { keywords: ['contact', 'support', 'help'], reply: 'You can reach us via WhatsApp, email, or our contact form. Our team responds within 24 hours.' },
        { keywords: ['prerequisite', 'requirements'], reply: 'Most courses assume basic computer skills; no prior coding needed. Check each course page for specifics.' },
        { keywords: ['refund', 'cancel'], reply: 'We have a 7‑day refund policy if you change your mind after registering.' },
        { keywords: ['batch', 'timing', 'schedule'], reply: 'Batches start every month and run weekdays evenings or weekends. Choose what fits you best.' },
        { keywords: ['support', 'mentor', 'helpdesk'], reply: 'Our support team is available 24/7 via WhatsApp and email.' },
      ];
      const lower = message.toLowerCase();
      const found = fallbacks.find(f => f.keywords.some(k => lower.includes(k)));
      responseText = found ? found.reply : 'I am here to help!';
    }

    if (process.env.MONGO_URI) {
      await Chat.create({
        userId: req.user._id,
        message,
        response: responseText
      });
    } else {
      memoryChats.push({
        userId: req.user.id || req.user._id,
        message,
        response: responseText,
        createdAt: new Date()
      });
    }

    res.json({ message, response: responseText });
  } catch (error) {
    console.error(error);
    // if something went wrong (e.g. OpenAI network error) send a fallback
    return res.json({ message, response: getFallback(message) });
  }
};