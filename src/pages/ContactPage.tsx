import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, textVariant, fadeIn } from '../utils/motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { socialLinks } from '../constants';

const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'success' | 'error' | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log('Form submitted:', form);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-6 sm:px-16 max-w-7xl mx-auto mt-20">
      <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
        <motion.p variants={fadeIn('up', 'tween', 0.1, 0.5)} className="text-textSecondary text-lg sm:text-xl mb-4">
          Get in touch
        </motion.p>
        <motion.h2 variants={textVariant(0.2)} className="text-white text-4xl sm:text-5xl font-bold mb-10">
          Contact.
        </motion.h2>

        <div className="flex flex-col lg:flex-row gap-12">
          <motion.div
            variants={fadeIn('right', 'spring', 0.3, 0.7)}
            className="flex-1 bg-surface p-8 rounded-2xl shadow-lg border border-border"
          >
            <h3 className="text-white text-3xl font-bold mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label htmlFor="name" className="block text-textSecondary text-sm font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="What's your name?"
                  className="w-full bg-background text-white border border-border rounded-lg py-3 px-4 placeholder:text-textSecondary focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-textSecondary text-sm font-medium mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="What's your email?"
                  className="w-full bg-background text-white border border-border rounded-lg py-3 px-4 placeholder:text-textSecondary focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-textSecondary text-sm font-medium mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={7}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What do you want to say?"
                  className="w-full bg-background text-white border border-border rounded-lg py-3 px-4 placeholder:text-textSecondary focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200 resize-none"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-primary hover:bg-accent text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
              {status === 'success' && (
                <p className="text-success mt-4 text-center">Thank you! Your message has been sent.</p>
              )}
              {status === 'error' && (
                <p className="text-error mt-4 text-center">Something went wrong. Please try again later.</p>
              )}
            </form>
          </motion.div>

          <motion.div
            variants={fadeIn('left', 'spring', 0.5, 0.7)}
            className="flex-1 bg-surface p-8 rounded-2xl shadow-lg border border-border flex flex-col gap-8"
          >
            <h3 className="text-white text-3xl font-bold mb-4">Contact Information</h3>
            <div className="flex items-center gap-4 text-textSecondary">
              <Mail className="w-8 h-8 text-primary" />
              <a href="mailto:shingareshruti12@gmail.com" className="text-lg hover:text-primary transition-colors duration-300">
                shingareshruti12@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-4 text-textSecondary">
              <Phone className="w-8 h-8 text-primary" />
              <a href="tel:9322086313" className="text-lg hover:text-primary transition-colors duration-300">
                9322086313
              </a>
            </div>
            <div className="flex items-start gap-4 text-textSecondary">
              <MapPin className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <p className="text-lg">Pune, Maharashtra</p>
            </div>

            <h3 className="text-white text-3xl font-bold mt-8 mb-4">Connect with Me</h3>
            <div className="flex gap-6 justify-center lg:justify-start">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-textSecondary hover:text-primary transition-colors duration-300 transform hover:scale-110"
                  aria-label={link.name}
                >
                  <link.icon className="w-10 h-10" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactPage;
