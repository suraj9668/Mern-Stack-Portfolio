import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs } from 'react-icons/fa';
import { SiMongodb, SiExpress } from 'react-icons/si';

const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const projects = [
    {
      id: 1,
      title: "E-Commerce MERN App",
      description: "Full-stack e-commerce platform with user authentication, shopping cart, payment integration, and admin dashboard.",
      technologies: [
        { name: "React", icon: FaReact, color: "#61dafb" },
        { name: "Node.js", icon: FaNodeJs, color: "#339933" },
        { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
        { name: "Express", icon: SiExpress, color: "#000000" }    
      ],
      github: "#",
      live: "#",
      featured: true
    },
    {
      id: 2,
      title: "Social Media Dashboard",
      description: "Real-time social media analytics dashboard with data visualization, user management, and responsive design.",
      technologies: [
        { name: "React", icon: FaReact, color: "#61dafb" },
        { name: "Node.js", icon: FaNodeJs, color: "#339933" },
        { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
        { name: "Express", icon: SiExpress, color: "#000000" }
      ],
      github: "#",
      live: "#",
      featured: true
    },
    {
      id: 3,
      title: "Task Management System",
      description: "Collaborative task management application with real-time updates, team collaboration, and project tracking.",
      technologies: [
        { name: "React", icon: FaReact, color: "#61dafb" },
        { name: "Node.js", icon: FaNodeJs, color: "#339933" },
        { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
        { name: "Express", icon: SiExpress, color: "#000000" }
      ],
      github: "#",
      live: "#"
    },
    {
      id: 4,
      title: "Weather App",
      description: "Modern weather application with location-based forecasts, interactive maps, and beautiful UI animations.",
      technologies: [
        { name: "React", icon: FaReact, color: "#61dafb" },
        { name: "Node.js", icon: FaNodeJs, color: "#339933" }
      ],
      github: "#",
      live: "#"
    },
    {
      id: 5,
      title: "Blog Platform",
      description: "Full-featured blogging platform with rich text editor, comment system, and user authentication.",
      technologies: [
        { name: "React", icon: FaReact, color: "#61dafb" },
        { name: "Node.js", icon: FaNodeJs, color: "#339933" },
        { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
        { name: "Express", icon: SiExpress, color: "#000000" }
      ],
      github: "#",
      live: "#"
    },
    {
      id: 6,
      title: "Portfolio Website",
      description: "Responsive portfolio website with modern animations, contact forms, and optimized performance.",
      technologies: [
        { name: "React", icon: FaReact, color: "#61dafb" }
      ],
      github: "#",
      live: "#"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section id="projects" className="py-24 bg-gradient-to-br from-gray-900 to-darker">
      <div className="max-w-6xl mx-auto px-5">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 className="text-5xl font-bold text-center mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent" variants={itemVariants}>
            Featured Projects
          </motion.h2>

          <motion.p className="text-center text-xl text-gray-300 mb-16" variants={itemVariants}>
            Showcasing my versatile MERN stack development skills through various projects
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                className={`bg-white/5 rounded-2xl border border-primary/20 backdrop-blur-md overflow-hidden hover:bg-white/10 hover:border-primary/40 transition-all cursor-pointer group ${project.featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  boxShadow: "0 20px 40px rgba(100, 255, 218, 0.2)"
                }}
                onClick={() => window.open(project.live, '_blank')}
              >
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <div className="absolute inset-0 bg-dark/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <motion.a 
                      href={project.github}
                      className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-primary hover:text-dark transition-all"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaGithub />
                    </motion.a>
                    <motion.a 
                      href={project.live}
                      className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-primary hover:text-dark transition-all"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaExternalLinkAlt />
                    </motion.a>
                  </div>
                  <div className="text-6xl text-primary/30">💻</div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => {
                      const IconComponent = tech.icon;
                      return (
                        <motion.div
                          key={index}
                          className="flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border text-sm"
                          style={{ borderColor: tech.color }}
                          whileHover={{ scale: 1.1 }}
                        >
                          <IconComponent style={{ color: tech.color }} />
                          <span>{tech.name}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div className="text-center" variants={itemVariants}>
            <p className="text-xl text-gray-300 mb-8">Want to see more of my work?</p>
            <motion.a 
              href="#contact" 
              className="bg-gradient-to-r from-primary to-secondary text-dark px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Work Together
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;