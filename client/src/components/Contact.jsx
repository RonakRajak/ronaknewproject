import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent!');
  };
  return (
    <section className="py-20 dark:bg-gray-800">
      <div className="max-w-2xl mx-auto px-4 text-gray-900 dark:text-gray-100">
        <motion.h2
          className="text-3xl font-bold text-center mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >Get in Touch</motion.h2>
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            placeholder="Your Name"
            required
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            placeholder="Your Email"
            required
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            placeholder="Your Message"
            rows="4"
            required
          />
          <button
            type="submit"
            className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark"
          >
            Send
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;