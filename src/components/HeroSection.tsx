import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn, textVariant } from '../utils/motion';

const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full h-screen mx-auto overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background/90"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col justify-center items-center h-full text-center px-6 sm:px-16">
        <motion.div variants={textVariant(0.5)} initial="hidden" animate="show" className="mb-8">
          <h1 className="text-white text-5xl sm:text-7xl font-extrabold leading-tight">
            Hi, I'm <span className="text-primary">Shruti Shingare</span>
          </h1>
          <p className="text-textSecondary text-lg sm:text-2xl mt-4 max-w-3xl mx-auto">
            I develop captivating web experiences, from intuitive user interfaces to robust backend systems.
          </p>
        </motion.div>

        <motion.div variants={fadeIn('up', 'spring', 1.0, 0.75)} initial="hidden" animate="show">
          <a
            href="#about"
            className="inline-block bg-primary hover:bg-accent text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Learn More About Me
          </a>
        </motion.div>
      </div>

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center z-10">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-textSecondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'loop',
              }}
              className="w-3 h-3 rounded-full bg-textSecondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
