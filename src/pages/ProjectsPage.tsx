import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, textVariant, fadeIn } from '../utils/motion';
import ProjectCard from '../components/ProjectCard';
import stockImage from './stock.jpeg';
import iplImage from './ipl.jpeg';
import resumeImage from './cv.png';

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
    image: stockImage, // Use the imported image variable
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
    image: iplImage, // Use the imported image variable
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
    image: resumeImage, // Use the imported image variable
    source_code_link: "https://github.com/Shrutu1010/Resume-builder-with-real-time-ATS-tracking-",
    live_demo_link: "https://vermillion-swan-61fd43.netlify.app/",
  },
];

const ProjectsPage: React.FC = () => {
  return (
    <section className="py-20 px-6 sm:px-16 max-w-7xl mx-auto mt-20">
      <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
        <motion.p
          variants={fadeIn('up', 'tween', 0.1, 0.5)}
          className="text-textSecondary text-lg sm:text-xl mb-4"
        >
          My Work
        </motion.p>

        <motion.h2
          variants={textVariant(0.2)}
          className="text-white text-4xl sm:text-5xl font-bold mb-10"
        >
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
          {projects.map((project, index) => (
            <ProjectCard key={`project-${index}`} {...project} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ProjectsPage;