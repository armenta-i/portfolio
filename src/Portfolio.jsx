import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import './portfolio.css';

// Glitch Text Component
const GlitchText = ({ children, className = '' }) => {
  const [glitch, setGlitch] = useState(false);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 3000 + Math.random() * 2000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <span className={`glitch-text ${className}`} data-glitch={glitch ? 'true' : 'false'}>
      <span className="glitch-layer">{children}</span>
      <span className="glitch-layer">{children}</span>
      <span className="glitch-layer">{children}</span>
      {children}
    </span>
  );
};

// Noise Background Component - Optimized
const NoiseBackground = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d', { alpha: false });
    // Reduce canvas size for better performance
    const scale = 0.5;
    canvas.width = window.innerWidth * scale;
    canvas.height = window.innerHeight * scale;
    
    let lastTime = 0;
    const fps = 15; // Limit to 15 FPS for noise
    const fpsInterval = 1000 / fps;
    
    const drawNoise = () => {
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const data = imageData.data;
      
      // Optimize loop by reducing iterations
      for (let i = 0; i < data.length; i += 8) { // Skip pixels for performance
        const noise = Math.random() * 30;
        data[i] = noise;
        data[i + 1] = noise;
        data[i + 2] = noise;
        data[i + 3] = 15;
      }
      
      ctx.putImageData(imageData, 0, 0);
    };
    
    let animationId;
    const animate = (currentTime) => {
      animationId = requestAnimationFrame(animate);
      
      const elapsed = currentTime - lastTime;
      if (elapsed > fpsInterval) {
        lastTime = currentTime - (elapsed % fpsInterval);
        drawNoise();
      }
    };
    
    animate(0);
    
    const handleResize = () => {
      canvas.width = window.innerWidth * scale;
      canvas.height = window.innerHeight * scale;
    };
    
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="noise-canvas" />;
};

// Scanlines Effect
const Scanlines = () => {
  return <div className="scanlines" />;
};

// RGB Split Cursor Effect - Optimized
const RGBCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const rafRef = useRef(null);
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      
      rafRef.current = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);
  
  return (
    <>
      <div 
        className="rgb-cursor rgb-cursor-r" 
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      />
      <div 
        className="rgb-cursor rgb-cursor-g" 
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      />
      <div 
        className="rgb-cursor rgb-cursor-b" 
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      />
    </>
  );
};

// Navigation Component
// Navigation Component - Optimized
const Navigation = ({ activeSection }) => {
  const navItems = ['Home', 'Work', 'About', 'Contact'];
  
  return (
    <motion.nav 
      className="nav"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="nav-content">
        <div className="nav-logo">
          <GlitchText className="logo-text">DEV//</GlitchText>
        </div>
        
        <ul className="nav-links">
          {navItems.map((item, index) => (
            <motion.li 
              key={item}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
            >
              <a 
                href={`#${item.toLowerCase()}`}
                className={activeSection === item.toLowerCase() ? 'active' : ''}
              >
                <span className="nav-number">0{index + 1}</span>
                <span className="nav-label">{item}</span>
              </a>
            </motion.li>
          ))}
        </ul>
        
        <div className="nav-status">
          <span className="status-dot"></span>
          <span className="status-text">AVAILABLE</span>
        </div>
      </div>
    </motion.nav>
  );
};

// Hero Section - Optimized
const HeroSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  return (
    <section id="home" className="hero-section">
      <motion.div 
        className="hero-content" 
        style={{ y, opacity, willChange: 'transform, opacity' }}
      >
        <motion.div 
          className="hero-label"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label-line"></span>
          <span className="label-text">CREATIVE DEVELOPER</span>
        </motion.div>
        
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlitchText>CRAFTING</GlitchText>
          <br />
          <span className="title-outline">DIGITAL</span>
          <br />
          <GlitchText>EXPERIENCES</GlitchText>
        </motion.h1>
        
        <motion.p 
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Full-stack developer specializing in immersive web experiences,
          <br />
          experimental interfaces, and digital art installations.
        </motion.p>
        
        <motion.div 
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <a href="#work" className="cta-button cta-primary">
            <span>VIEW PROJECTS</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </a>
          <a href="#contact" className="cta-button cta-secondary">
            <span>GET IN TOUCH</span>
          </a>
        </motion.div>
        
        <motion.div 
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <span className="scroll-text">SCROLL</span>
          <div className="scroll-line"></div>
        </motion.div>
      </motion.div>
      
      <div className="hero-grid"></div>
    </section>
  );
};

// Project Card Component - Optimized
const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div 
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px", amount: 0.3 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1]
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="project-image">
        <div 
          className="project-image-overlay"
          style={{ opacity: isHovered ? 1 : 0 }}
        >
          <span className="project-view">VIEW PROJECT</span>
        </div>
        <div className="project-number">
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>
      
      <div className="project-info">
        <div className="project-meta">
          <span className="project-year">{project.year}</span>
          <span className="project-type">{project.type}</span>
        </div>
        
        <h3 className="project-title">
          <GlitchText>{project.title}</GlitchText>
        </h3>
        
        <p className="project-description">{project.description}</p>
        
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="project-tag">{tag}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// Work Section
const WorkSection = () => {
  const projects = [
    {
      title: 'NEURAL DREAMS',
      year: '2024',
      type: 'Web Experience',
      description: 'An AI-powered generative art platform exploring the intersection of machine learning and creative expression.',
      tags: ['React', 'WebGL', 'TensorFlow.js']
    },
    {
      title: 'CYBERPUNK ARCHIVE',
      year: '2024',
      type: 'Digital Gallery',
      description: 'Interactive 3D archive showcasing retro-futuristic design aesthetics with immersive navigation.',
      tags: ['Three.js', 'GSAP', 'Next.js']
    },
    {
      title: 'GLITCH PROTOCOL',
      year: '2023',
      type: 'E-commerce',
      description: 'High-performance online store with experimental UI patterns and real-time inventory management.',
      tags: ['Vue.js', 'Node.js', 'Stripe']
    },
    {
      title: 'TERMINAL VELOCITY',
      year: '2023',
      type: 'Portfolio Site',
      description: 'Command-line inspired portfolio website with terminal emulation and ASCII art effects.',
      tags: ['TypeScript', 'Canvas API', 'Framer Motion']
    }
  ];
  
  return (
    <section id="work" className="work-section">
      <div className="section-container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">SELECTED PROJECTS</span>
          <h2 className="section-title">
            <GlitchText>RECENT WORK</GlitchText>
          </h2>
        </motion.div>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Skills Component - Optimized with CSS
const SkillsMarquee = () => {
  const skills = [
    'REACT', 'TYPESCRIPT', 'NODE.JS', 'THREE.JS', 'WEBGL', 'NEXT.JS',
    'FRAMER MOTION', 'GSAP', 'TAILWIND', 'MONGODB', 'POSTGRESQL', 'GRAPHQL'
  ];
  
  return (
    <div className="skills-marquee">
      <div className="marquee-content">
        {[...skills, ...skills, ...skills].map((skill, index) => (
          <span key={index} className="marquee-item">
            {skill}
            <span className="marquee-separator">●</span>
          </span>
        ))}
      </div>
    </div>
  );
};

// About Section
const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="about-grid">
          <motion.div 
            className="about-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px", amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-label">ABOUT ME</span>
            <h2 className="section-title">
              <GlitchText>CREATIVE</GlitchText>
              <br />
              <span className="title-outline">TECHNOLOGIST</span>
            </h2>
            
            <div className="about-text">
              <p>
                I'm a creative developer who bridges the gap between design and technology,
                crafting digital experiences that push the boundaries of what's possible on the web.
              </p>
              <p>
                With a background in computer science and a passion for experimental design,
                I specialize in creating immersive, performant web applications that leave
                lasting impressions.
              </p>
              <p>
                When I'm not coding, you'll find me exploring generative art, contributing
                to open-source projects, or experimenting with the latest web technologies.
              </p>
            </div>
            
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">5+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Client Satisfaction</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="about-image"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px", amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="image-frame">
              <div className="image-placeholder">
                <div className="image-grid"></div>
                <span className="image-label">PROFILE.JPG</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <SkillsMarquee />
    </section>
  );
};

// Contact Section - Optimized
const ContactSection = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <motion.div 
          className="contact-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px", amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">GET IN TOUCH</span>
          <h2 className="section-title">
            <GlitchText>LET'S CREATE</GlitchText>
            <br />
            <span className="title-outline">SOMETHING</span>
            <br />
            <GlitchText>AMAZING</GlitchText>
          </h2>
          
          <div className="contact-links">
            <a href="mailto:hello@example.com" className="contact-link">
              <span className="link-label">EMAIL</span>
              <span className="link-value">hello@example.com</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </a>
            
            <a href="https://github.com" className="contact-link" target="_blank" rel="noopener noreferrer">
              <span className="link-label">GITHUB</span>
              <span className="link-value">@username</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </a>
            
            <a href="https://linkedin.com" className="contact-link" target="_blank" rel="noopener noreferrer">
              <span className="link-label">LINKEDIN</span>
              <span className="link-value">/in/username</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </a>
            
            <a href="https://twitter.com" className="contact-link" target="_blank" rel="noopener noreferrer">
              <span className="link-label">TWITTER</span>
              <span className="link-value">@username</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <span className="footer-text">© 2024 All rights reserved</span>
        </div>
        
        <div className="footer-right">
          <span className="footer-text">Designed & Developed with</span>
          <span className="footer-heart">♥</span>
        </div>
      </div>
    </footer>
  );
};

// Main App Component - Optimized
const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Reduce loader time for faster initial render
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);
  
  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const sections = ['home', 'work', 'about', 'contact'];
          const scrollPosition = window.scrollY + window.innerHeight / 2;
          
          for (const section of sections) {
            const element = document.getElementById(section);
            if (element) {
              const { offsetTop, offsetHeight } = element;
              if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                setActiveSection(section);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div 
            className="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="loader-content">
              <motion.div 
                className="loader-bar"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              />
              <GlitchText className="loader-text">INITIALIZING</GlitchText>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="portfolio">
        <NoiseBackground />
        <Scanlines />
        <RGBCursor />
        
        <Navigation activeSection={activeSection} />
        <HeroSection />
        <WorkSection />
        <AboutSection />
        <ContactSection />
        <Footer />
      </div>
      
    </>
  );
};

export default Portfolio;