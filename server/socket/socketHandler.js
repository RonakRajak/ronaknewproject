import axios from 'axios';
// simple socket handling without DB
export const socketHandler = (io, socket) => {
  console.log('New client connected', socket.id);

  // fallback logic borrowed from REST controller; invoked when OpenAI
  // request fails or no key is provided.
  const fallbackReply = (msg) => {
    const fallbacks = [
      { keywords: ['price', 'cost', 'pricing'], reply: 'You can see our prices right on the website.' },
      { keywords: ['service', 'services', 'offer'], reply: 'We build chatbots and connect them to WhatsApp.' },
      { keywords: ['hello', 'hi', 'hey', 'greetings'], reply: 'Hi there! Glad you dropped by. What can I do for you?' },
      { keywords: ['thanks', 'thank you', 'appreciate'], reply: 'No problem at all – happy to help!' },
      { keywords: ['course', 'courses', 'how many courses'], reply: 'We’ve got a bunch of courses: web dev, mobile apps, data science, ML, cloud – anything you’re curious about?' },
      { keywords: ['web development', 'web', 'html', 'css', 'javascript'], reply: 'Our web dev course walks you through HTML, CSS, JS, React and Node. It usually takes about three months. Sound good?' },
      { keywords: ['data science', 'data', 'analytics'], reply: 'The data science track covers Python, SQL, stats and basic ML. It’s a four‑month hands‑on program.' },
      { keywords: ['machine learning', 'ml', 'ai', 'artificial'], reply: 'In ML you’ll learn algorithms, neural nets and how to build smart apps. Great if you love data.' },
      { keywords: ['mobile', 'app', 'android', 'ios'], reply: 'For mobile apps we teach React Native and Flutter so you can make Android and iOS apps in a few months.' },
      { keywords: ['duration', 'how long', 'time'], reply: 'Most courses run 1‑4 months. You can do them part‑time too.' },
      { keywords: ['certificate', 'certification'], reply: 'Yes, we’ll give you a certificate when you finish.' },
      { keywords: ['fee', 'cost', 'payment'], reply: 'Fees depend on the course – check the site or drop us a message for details.' },
      { keywords: ['enrollment', 'join', 'register', 'signup'], reply: 'Just hit the Register button on our site – it only takes a couple of minutes.' },
      { keywords: ['instructor', 'teacher', 'mentor', 'trainer'], reply: 'Our instructors are industry folks with real experience. They guide you one‑on‑one.' },
      { keywords: ['placement', 'job', 'career'], reply: 'We’ve got a team that helps students land jobs at top companies.' },
      { keywords: ['discount', 'offer', 'promo'], reply: 'Sometimes we run discounts for early birds or groups – keep an eye on the site.' },
      { keywords: ['contact', 'support', 'help'], reply: 'Reach us on WhatsApp, email or through the contact form. We reply within a day.' },
      { keywords: ['prerequisite', 'requirements'], reply: 'Most courses assume basic computer skills; no prior coding needed. Check each course page for specifics.' },
      { keywords: ['refund', 'cancel'], reply: 'We have a 7‑day refund policy if you change your mind after registering.' },
      { keywords: ['batch', 'timing', 'schedule'], reply: 'Batches start every month and run weekdays evenings or weekends. Choose what fits you best.' },
      { keywords: ['support', 'mentor', 'helpdesk'], reply: 'Our support team is available 24/7 via WhatsApp and email.' },
    ];
    const lower = msg.toLowerCase();
    const found = fallbacks.find(f => f.keywords.some(k => lower.includes(k)));
    return found ? found.reply : 'I am here to help!';
  };

  socket.on('sendMessage', async ({ token, message }) => {
    try {
      let responseText = '';
      if (process.env.OPENAI_API_KEY) {
        const openaiRes = await axios.post(
          'https://api.openai.com/v1/chat/completions',
          { model: 'gpt-3.5-turbo', messages: [{ role: 'user', content: message }] },
          { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } }
        );
        responseText = openaiRes.data.choices[0].message.content;
      } else {
        // same fallback list as in REST controller
        const fallbacks = [
          { keywords: ['price', 'cost', 'pricing'], reply: 'You can see our prices right on the website.' },
          { keywords: ['service', 'services', 'offer'], reply: 'We build chatbots and connect them to WhatsApp.' },
          { keywords: ['hello', 'hi', 'hey', 'greetings'], reply: 'Hi there! Glad you dropped by. What can I do for you?' },
          { keywords: ['thanks', 'thank you', 'appreciate'], reply: 'No problem at all – happy to help!' },
          { keywords: ['course', 'courses', 'how many courses'], reply: 'We’ve got a bunch of courses: web dev, mobile apps, data science, ML, cloud – anything you’re curious about?' },
          { keywords: ['web development', 'web', 'html', 'css', 'javascript'], reply: 'Our web dev course walks you through HTML, CSS, JS, React and Node. It usually takes about three months. Sound good?' },
          { keywords: ['data science', 'data', 'analytics'], reply: 'The data science track covers Python, SQL, stats and basic ML. It’s a four‑month hands‑on program.' },
          { keywords: ['machine learning', 'ml', 'ai', 'artificial'], reply: 'In ML you’ll learn algorithms, neural nets and how to build smart apps. Great if you love data.' },
          { keywords: ['mobile', 'app', 'android', 'ios'], reply: 'For mobile apps we teach React Native and Flutter so you can make Android and iOS apps in a few months.' },
          { keywords: ['duration', 'how long', 'time'], reply: 'Most courses run 1‑4 months. You can do them part‑time too.' },
          { keywords: ['certificate', 'certification'], reply: 'Yes, we’ll give you a certificate when you finish.' },
          { keywords: ['fee', 'cost', 'payment'], reply: 'Fees depend on the course – check the site or drop us a message for details.' },
          { keywords: ['enrollment', 'join', 'register', 'signup'], reply: 'Just hit the Register button on our site – it only takes a couple of minutes.' },
          { keywords: ['instructor', 'teacher', 'mentor', 'trainer'], reply: 'Our mentors are industry folks with real experience. They guide you one‑on‑one.' },
          { keywords: ['placement', 'job', 'career'], reply: 'We’ve got a team that helps students land jobs at top companies.' },
          { keywords: ['discount', 'offer', 'promo'], reply: 'Sometimes we run discounts for early birds or groups – keep an eye on the site.' },
          { keywords: ['contact', 'support', 'help'], reply: 'Reach us on WhatsApp, email or through the contact form. We reply within a day.' },
        ];
        const lower = message.toLowerCase();
        const found = fallbacks.find(f => f.keywords.some(k => lower.includes(k)));
        responseText = found ? found.reply : 'I am here to help!';
      }
      // only send the bot's response; the client will treat it as the
      // message text. including the original message can confuse the bubble
      // rendering logic.
      socket.emit('receiveMessage', { response: responseText });
    } catch (err) {
      console.error('Socket error', err);
      // send a fallback message so the client sees something instead of
      // hanging with no reply when OpenAI or the network is unreachable
      socket.emit('receiveMessage', { response: fallbackReply(message) });
    }
  });
  socket.on('disconnect', () => console.log('Client disconnected', socket.id));
};