import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _replyto: formData.email,
          _subject: `New message from ${formData.name} - Portfolio Contact`
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    }
    
    setIsSubmitting(false);
    setTimeout(() => setSubmitStatus(''), 5000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="contact" className="py-24 bg-dark">
      <div className="max-w-6xl mx-auto px-5">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 className="text-5xl font-bold text-center mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent" variants={itemVariants}>
            Get In Touch
          </motion.h2>

          <motion.p className="text-center text-xl text-gray-300 mb-16" variants={itemVariants}>
            Ready to bring your ideas to life? Let's discuss your next project!
          </motion.p>

          <div className="grid md:grid-cols-2 gap-16">
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-8">Let's Connect</h3>
              
              <div className="space-y-6 mb-8">
                {[
                  { icon: FaEnvelope, label: 'Email', value: 'surajmalviya9668@gmail.com' },
                  { icon: FaPhone, label: 'Phone', value: '+91-8085139668' },
                  { icon: FaMapMarkerAlt, label: 'Location', value: 'Rehti,Khategaon ,Dewas(MP)' }
                ].map((contact, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-primary/20 hover:bg-white/10 transition-all"
                    whileHover={{ x: 10 }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-dark">
                      <contact.icon />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">{contact.label}</p>
                      <p className="font-semibold">{contact.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex gap-4">
                {[
                  { icon: FaGithub, href: 'https://github.com/suraj9668', color: '#333' },
                  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/suraj-malviya07', color: '#0077b5' },
                  { icon: FaEnvelope, href: 'mailto:surajmalviya9668@gmail.com?subject=Job%20Opportunity&body=Hello%20Suraj,', color: '#ea4335' }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-xl hover:bg-primary hover:text-dark transition-all"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <social.icon />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-4 bg-white/5 border border-primary/20 rounded-xl focus:border-primary focus:outline-none transition-all"
                    required
                  />
                </div>
                
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-4 bg-white/5 border border-primary/20 rounded-xl focus:border-primary focus:outline-none transition-all"
                    required
                  />
                </div>
                
                <div>
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full p-4 bg-white/5 border border-primary/20 rounded-xl focus:border-primary focus:outline-none transition-all resize-none"
                    required
                  ></textarea>
                </div>

                {submitStatus === 'success' && (
                  <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400">
                    Message sent successfully! I'll get back to you soon.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400">
                    Failed to send message. Please try again or email directly.
                  </div>
                )}
                
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-primary to-secondary text-dark py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-50"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      <div className="mt-16 pt-8 border-t border-primary/20 text-center">
        <p className="text-gray-400">
          © 2024 MERN Stack Developer. Built with React & Tailwind CSS.
        </p>
      </div>
    </section>
  );
};

export default Contact;