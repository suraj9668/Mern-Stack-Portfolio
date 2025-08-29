import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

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
    <section id="about" className="py-24 bg-gradient-to-br from-gray-900 to-darker">
      <div className="max-w-6xl mx-auto px-5">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent" variants={itemVariants}>
            About Me
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div variants={itemVariants}>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                I'm a passionate <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-semibold">MERN Stack Developer</span> with 
                a strong foundation in modern web technologies. My programming journey began with 
                <span className="text-primary font-semibold"> Java during my first year of BCA</span>, where I mastered core concepts 
                and earned a <span className="text-primary font-semibold">Java certification from my college</span>. This solid foundation 
                evolved into creating full-stack applications using cutting-edge technologies.
              </p>
              
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                I specialize in building scalable web applications using MongoDB for database 
                management, Express.js for server-side development, React.js for creating 
                dynamic user interfaces, and Node.js for backend services. My expertise 
                extends to creating responsive, mobile-first designs that provide exceptional 
                user experiences across all devices.
              </p>

              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                I'm constantly learning and staying updated with the latest trends in web 
                development, always striving to write clean, efficient, and maintainable code. 
                My goal is to create digital solutions that not only meet technical requirements 
                but also deliver outstanding user experiences.
              </p>

              <motion.div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-2xl border border-primary/30 mb-12" variants={itemVariants}>
                <h3 className="text-xl font-semibold text-primary mb-3">🎓 Academic Foundation</h3>
                <p className="text-gray-300">
                  <a 
                    href="https://www.linkedin.com/posts/suraj-malviya07_i-am-excited-to-share-that-i-have-completed-activity-7273570557843918848-oFHw?utm_source=share&utm_medium=member_desktop&rcm=ACoAADjvi7MBeiIW4vMVYlgBoz7UkEuQrGvW8qo" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-semibold text-primary hover:text-secondary transition-colors underline decoration-primary/50 hover:decoration-secondary"
                  >
                    Java Certified Developer
                  </a> - Completed comprehensive Java certification 
                  course during BCA first year, mastering core concepts including OOP, data structures, 
                  and programming fundamentals that form the backbone of my development skills.
                </p>
              </motion.div>

              <div className="grid grid-cols-3 gap-8">
                {[
                  { number: '2+', label: 'Years Experience' },
                  { number: '15+', label: 'Projects Completed' },
                  { number: '100%', label: 'Client Satisfaction' }
                ].map((stat, index) => (
                  <motion.div 
                    key={index}
                    className="text-center p-6 bg-primary/5 rounded-2xl border border-primary/20 hover:bg-primary/10 hover:-translate-y-2 transition-all"
                    whileHover={{ scale: 1.05 }}
                  >
                    <h3 className="text-4xl font-bold text-primary mb-2">{stat.number}</h3>
                    <p className="text-gray-300 text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div className="flex justify-center" variants={itemVariants}>
              <div className="relative w-80 h-80">
                <div className="w-full h-full border-2 border-primary/30 rounded-full animate-rotate">
                  {[
                    { name: 'React', pos: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2' },
                    { name: 'Node', pos: 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2' },
                    { name: 'Mongo', pos: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2' },
                    { name: 'Express', pos: 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2' }
                  ].map((tech, index) => (
                    <div 
                      key={index}
                      className={`absolute w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-dark text-sm font-semibold animate-counter-rotate ${tech.pos}`}
                    >
                      {tech.name}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;