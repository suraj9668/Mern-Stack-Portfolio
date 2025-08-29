import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 ${
              i === 0 ? 'w-20 h-20 top-1/5 left-1/10' :
              i === 1 ? 'w-30 h-30 top-3/5 right-1/10' :
              i === 2 ? 'w-15 h-15 top-4/5 left-1/5' :
              i === 3 ? 'w-25 h-25 top-1/10 right-3/10' :
              i === 4 ? 'w-10 h-10 top-2/5 left-1/20' :
              'w-22 h-22 top-7/10 right-2/5'
            }`}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-5">
        <motion.div 
          className="grid md:grid-cols-2 gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <motion.h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Hi, I'm a <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">MERN Stack</span>
              <br />Developer
            </motion.h1>
            
            <motion.p className="text-xl text-gray-300 mb-8 leading-relaxed" variants={itemVariants}>
              Java-certified full-stack developer with expertise in MongoDB, Express.js, 
              React.js, and Node.js. I create modern, responsive web applications 
              with clean code and exceptional user experiences.
            </motion.p>

            <motion.div className="flex flex-wrap gap-3 mb-10" variants={itemVariants}>
              {['Java', 'HTML5', 'CSS3', 'JavaScript', 'React.js', 'Node.js'].map((skill) => (
                <span key={skill} className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium border border-primary/30">
                  {skill}
                </span>
              ))}
            </motion.div>

            <motion.div className="flex flex-col sm:flex-row gap-6 mb-12" variants={itemVariants}>
              <a href="#projects" className="bg-gradient-to-r from-primary to-secondary text-dark px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all hover:-translate-y-1">
                View My Work
              </a>
              <a href="#contact" className="border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-dark transition-all hover:-translate-y-1 flex items-center gap-2">
                <FaDownload /> Download CV
              </a>
            </motion.div>

            <motion.div className="flex gap-6" variants={itemVariants}>
              {[
                { icon: FaGithub, href: 'https://github.com/suraj9668' },
                { icon: FaLinkedin, href: 'https://www.linkedin.com/in/suraj-malviya07' },
                { icon: FaEnvelope,href: 'mailto:surajm.bca2023@ssism.org?subject=Job%20Opportunity&body=Hello%20Suraj,' }
              ].map((social, index) => (
                <motion.a 
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-primary text-xl hover:bg-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all"
                  whileHover={{ scale: 1.2, rotate: index % 2 === 0 ? 5 : -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            className="flex justify-center"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-96 h-96 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full flex items-center justify-center backdrop-blur-md border-2 border-primary/30">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary/50 shadow-2xl">
                <img 
                  src="https://media.licdn.com/dms/image/v2/D4D03AQFmQdq8gzzstg/profile-displayphoto-crop_800_800/B4DZixDt46HwAI-/0/1755317202712?e=1759363200&v=beta&t=Q_BcH6cYGKzEIL4xbGoe3ynTh5_vBtLvzPdWj77v7gs"
                  alt="Suraj Malviya - MERN Stack Developer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;