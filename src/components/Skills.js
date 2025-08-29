import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaDatabase, FaJava } from 'react-icons/fa';
import { SiMongodb, SiExpress } from 'react-icons/si';

const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const skills = [
    { name: 'Java', icon: FaJava, level: 85, color: '#f89820' },
    { name: 'HTML5', icon: FaHtml5, level: 95, color: '#e34f26' },
    { name: 'CSS3', icon: FaCss3Alt, level: 90, color: '#1572b6' },
    { name: 'JavaScript', icon: FaJs, level: 88, color: '#f7df1e' },
    { name: 'React.js', icon: FaReact, level: 85, color: '#61dafb' },
    { name: 'Node.js', icon: FaNodeJs, level: 82, color: '#339933' },
    { name: 'Express.js', icon: SiExpress, level: 80, color: '#000000' },
    { name: 'MongoDB', icon: SiMongodb, level: 78, color: '#47a248' },
    { name: 'Database', icon: FaDatabase, level: 75, color: '#336791' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section id="skills" className="py-24 bg-dark">
      <div className="max-w-6xl mx-auto px-5">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 className="text-5xl font-bold text-center mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent" variants={itemVariants}>
            Technical Skills
          </motion.h2>

          <motion.p className="text-center text-xl text-gray-300 mb-16" variants={itemVariants}>
            Proficient in Java core concepts and complete MERN stack with strong fundamentals in web technologies
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  className="bg-white/5 p-8 rounded-2xl border border-primary/20 backdrop-blur-md hover:bg-white/10 hover:border-primary/40 transition-all"
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: `0 10px 30px ${skill.color}20`
                  }}
                >
                  <div className="text-5xl mb-4 flex justify-center" style={{ color: skill.color }}>
                    <IconComponent />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-center mb-6">{skill.name}</h3>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: skill.color }}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1.5, delay: index * 0.1 }}
                      />
                    </div>
                    <span className="text-primary font-semibold min-w-[40px]">{skill.level}%</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-12 rounded-3xl border-2 border-primary/30 text-center" variants={itemVariants}>
            <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              MERN Stack Expertise
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: SiMongodb, name: 'MongoDB' },
                { icon: SiExpress, name: 'Express.js' },
                { icon: FaReact, name: 'React.js' },
                { icon: FaNodeJs, name: 'Node.js' }
              ].map((tech, index) => (
                <motion.div 
                  key={index}
                  className="flex flex-col items-center gap-4 p-6 bg-white/5 rounded-2xl border border-primary/20 hover:bg-primary/10 hover:border-primary/50 transition-all cursor-pointer"
                  whileHover={{ scale: 1.1, rotate: index % 2 === 0 ? 5 : -5 }}
                >
                  <tech.icon className="text-4xl text-primary" />
                  <span className="font-semibold">{tech.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;