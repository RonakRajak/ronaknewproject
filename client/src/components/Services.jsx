import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    { title: 'Web Development', description: 'Learn HTML, CSS, JavaScript, and React.' },
    { title: 'Data Science', description: 'Master Python, SQL, and machine learning.' },
    { title: 'Mobile Apps', description: 'Build Android and iOS apps with React Native.' },
  ];

  return (
    <section className="py-20 bg-gray-100 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          className="text-3xl font-bold text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Our Courses
        </motion.h2>
        <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={i}
              className="p-6 bg-white dark:bg-gray-700 rounded-xl shadow-lg backdrop-blur"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p>{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;