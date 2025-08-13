import React from 'react';
import HeroSection from '../components/HeroSection';
import { motion } from 'framer-motion';
import { fadeIn, staggerContainer, textVariant } from '../utils/motion';
import { skills } from '../constants';
import ProjectCard from '../components/ProjectCard';
import { Link } from 'react-router-dom';

// Import images as packages
import stockImage from './stock.jpeg';
import iplImage from './ipl.jpeg';
import cvImage from './cv.png';

const projects = [
  {
    index: 0,
    name: "Stock Price Prediction",
    description: "Predicts future stock prices using historical market data with LSTM deep learning models, providing visual analytics for investors.",
    tags: [
      { name: "python", color: "text-primary" },
      { name: "tensorflow", color: "text-accent" },
      { name: "machine-learning", color: "text-primary/80" },
    ],
    image: stockImage,
    source_code_link: "https://github.com/Shrutu1010/Stock-Price-Prediction",
  },
  {
    index: 1,
    name: "IPL Predictor 2025",
    description: "Forecasts IPL match outcomes based on 2008-2024 historical data, player stats, and team performance metrics using ensemble ML models.",
    tags: [
      { name: "python", color: "text-primary" },
      { name: "flask", color: "text-accent" },
      { name: "react", color: "text-primary/80" },
    ],
    image: iplImage,
    source_code_link: "https://github.com/Shrutu1010/IPL-Predictor-2025",
  },
  {
    index: 2,
    name: "Resume Builder with Real-Time ATS Tracking",
    description: "A web-based resume builder with live ATS scoring and optimization tips, supporting PDF exports and multiple modern templates.",
    tags: [
      { name: "react", color: "text-primary" },
      { name: "nodejs", color: "text-accent" },
      { name: "mongodb", color: "text-primary/80" },
    ],
 
    image: cvImage,
    source_code_link: "https://github.com/Shrutu1010/Resume-builder-with-real-time-ATS-tracking-",
    live_demo_link: "https://vermillion-swan-61fd43.netlify.app/",
  },
];


const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />

      <section id="about" className="py-20 px-6 sm:px-16 max-w-7xl mx-auto">
        <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
          <motion.p variants={fadeIn('up', 'tween', 0.1, 0.5)} className="text-textSecondary text-lg sm:text-xl mb-4">
            Introduction
          </motion.p>
          <motion.h2 variants={textVariant(0.2)} className="text-white text-4xl sm:text-5xl font-bold mb-10">
            Overview.
          </motion.h2>

          <motion.p
            variants={fadeIn('up', 'tween', 0.3, 0.7)}
            className="mt-4 text-textSecondary text-lg leading-relaxed max-w-3xl"
          >
            I'm a passionate software developer with expertise in building robust and scalable web applications.
            My journey in tech has equipped me with a strong foundation in both frontend and backend technologies,
            allowing me to craft seamless user experiences and powerful server-side solutions. I thrive on
            solving complex problems and continuously learning new technologies to deliver high-quality products.
          </motion.p>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {skills.slice(0, 3).map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={fadeIn('up', 'spring', index * 0.2, 0.75)}
                className="bg-surface p-8 rounded-2xl shadow-lg flex flex-col items-center text-center border border-border hover:border-primary transition-all duration-300"
              >
                <skill.icon className="w-16 h-16 text-primary mb-4" />
                <h3 className="text-white text-xl font-semibold mb-2">{skill.name}</h3>
                <p className="text-textSecondary text-sm">{skill.description.split(',')[0]}</p>
              </motion.div>
            ))}
          </div>
          <motion.div variants={fadeIn('up', 'spring', 0.5, 0.75)} className="text-center mt-12">
            <Link
              to="/about"
              className="inline-block bg-primary hover:bg-accent text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              View All Skills & Experience
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <section id="projects" className="py-20 px-6 sm:px-16 max-w-7xl mx-auto">
        <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
          <motion.p variants={fadeIn('up', 'tween', 0.1, 0.5)} className="text-textSecondary text-lg sm:text-xl mb-4">
            My Work
          </motion.p>
          <motion.h2 variants={textVariant(0.2)} className="text-white text-4xl sm:text-5xl font-bold mb-10">
            Projects.
          </motion.h2>

          <motion.p
            variants={fadeIn('up', 'tween', 0.3, 0.7)}
            className="mt-4 text-textSecondary text-lg leading-relaxed max-w-3xl"
          >
            Here are some of the projects I've worked on, showcasing my skills and passion for development.
            Each project includes a brief description, technologies used, and links to code repositories and live demos.
          </motion.p>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.slice(0, 3).map((project, index) => (
              <ProjectCard key={`project-${index}`} index={index} {...project} />
            ))}
          </div>
          <motion.div variants={fadeIn('up', 'spring', 0.5, 0.75)} className="text-center mt-12">
            <Link
              to="/projects"
              className="inline-block bg-primary hover:bg-accent text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              View All Projects
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
};

export default HomePage;