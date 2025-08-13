import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn, staggerContainer, textVariant } from '../utils/motion';
import { skills, education } from '../constants';
import { FaLaptopCode, FaChartLine } from 'react-icons/fa';
import girlImage from './girl.jpeg';

const AboutPage: React.FC = () => {
  // Updated education data
  const updatedEducation = [
    {
      degree: 'Bachelor of Computer Engineering',
      institution: 'Gramin Technical and Management Campus, Nanded',
      date: '2024-2025',
      points: [
        '7.8 SGPA',
        'Awarded Magna Cum Laude',
        'Awarded Best Thesis and Research Paper',
        'President, Marketing Society',
      ],
      icon: education[0].icon,
      iconBg: education[0].iconBg,
    },
    {
      degree: 'Diploma in Computer Engineering',
      institution: 'Government Polytechnic College, Dharashiv',
      date: '2021-2023',
      points: [
        '76.6%',
        'Dean’s List for multiple semesters',
        'Merit Scholar',
        'Editor-in-Chief, College Paper',
      ],
      icon: education[1].icon,
      iconBg: education[1].iconBg,
    },
  ];

  // Updated experience data
  const updatedExperiences = [
    {
      title: "HackFusion'24 – Team Leader",
      company_name: '36-Hour Hackathon',
      date: '2024',
      icon: FaLaptopCode,
      iconBg: '#4CAF50',
      points: [
        'Led a 4-member team through a non-stop 36-hour national-level hackathon',
        'Delegated tasks and ensured real-time collaboration using GitHub',
        'Built a full-stack web application under strict deadlines',
        'Presented a working prototype and secured recognition for innovation',
      ],
    },
    {
      title: 'IPL Win Prediction – Finalist',
      company_name: 'Online Hackathon',
      date: '2025',
      icon: FaChartLine,
      iconBg: '#2196F3',
      points: [
        'Developed a machine learning model to predict IPL outcomes',
        'Reached the final round among top teams across India',
        'Handled model training, evaluation, and visualization in Python',
        'Integrated prediction results into a web dashboard for presentation',
      ],
    },
  ];

  return (
    <section className="py-20 px-6 sm:px-16 max-w-7xl mx-auto mt-20">
      <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
        <motion.p variants={fadeIn('up', 'tween', 0.1, 0.5)} className="text-textSecondary text-lg sm:text-xl mb-4">
          Get to know
        </motion.p>
        <motion.h2 variants={textVariant(0.2)} className="text-white text-4xl sm:text-5xl font-bold mb-10">
          About Me.
        </motion.h2>

        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <motion.div variants={fadeIn('right', 'spring', 0.3, 0.7)} className="md:w-1/3 flex justify-center">
            <img
              src={girlImage}
              alt="Shruti Shingare"
              className="rounded-3xl object-cover w-64 h-64 md:w-80 md:h-80 shadow-xl border-4 border-primary"
            />
          </motion.div>
          <motion.div variants={fadeIn('left', 'spring', 0.5, 0.7)} className="md:w-2/3 text-center md:text-left">
            <p className="text-textSecondary text-lg leading-relaxed mb-6">
              Hello! I'm Shruti Shingare, a dedicated and innovative software engineer with a passion for crafting
              impactful digital solutions. With a strong background in full-stack development, I specialize in
              building dynamic web applications that are both visually appealing and highly functional.
              My expertise spans across modern JavaScript frameworks, robust backend technologies, and efficient
              database management.
            </p>
            <p className="text-textSecondary text-lg leading-relaxed">
              I believe in continuous learning and staying updated with the latest industry trends to deliver
              cutting-edge solutions. Whether it's optimizing performance, enhancing user experience, or
              architecting scalable systems, I approach every challenge with enthusiasm and a commitment to excellence.
              Let's build something amazing together!
            </p>
          </motion.div>
        </div>

        <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="mb-20">
          <motion.h3 variants={textVariant(0.1)} className="text-white text-3xl sm:text-4xl font-bold mb-8 text-center">
            My Skills
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={fadeIn('up', 'spring', index * 0.1, 0.75)}
                className="bg-surface p-8 rounded-2xl shadow-lg flex flex-col items-center text-center border border-border hover:border-primary transition-all duration-300"
              >
                <skill.icon className="w-16 h-16 text-primary mb-4" />
                <h4 className="text-white text-xl font-semibold mb-2">{skill.name}</h4>
                <p className="text-textSecondary text-sm">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="mb-20">
          <motion.h3 variants={textVariant(0.1)} className="text-white text-3xl sm:text-4xl font-bold mb-8 text-center">
            Work Experience
          </motion.h3>
          <div className="relative pl-8 border-l-4 border-primary">
            {updatedExperiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={fadeIn('right', 'spring', index * 0.2, 0.75)}
                className="mb-12 relative"
              >
                <div
                  className="absolute -left-6 top-0 w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: exp.iconBg }}
                >
                  <exp.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-white text-2xl font-semibold">{exp.title}</h4>
                <p className="text-textSecondary text-lg font-medium mb-2">{exp.company_name}</p>
                <p className="text-textSecondary text-sm mb-4">{exp.date}</p>
                <ul className="list-disc ml-5 space-y-2 text-textSecondary">
                  {exp.points.map((point, i) => (
                    <li key={i} className="text-sm leading-relaxed">
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
          <motion.h3 variants={textVariant(0.1)} className="text-white text-3xl sm:text-4xl font-bold mb-8 text-center">
            Education
          </motion.h3>
          <div className="relative pl-8 border-l-4 border-accent">
            {updatedEducation.map((edu, index) => (
              <motion.div
                key={index}
                variants={fadeIn('right', 'spring', index * 0.2, 0.75)}
                className="mb-12 relative"
              >
                <div
                  className="absolute -left-6 top-0 w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: edu.iconBg }}
                >
                  <edu.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-white text-2xl font-semibold">{edu.degree}</h4>
                <p className="text-textSecondary text-lg font-medium mb-2">{edu.institution}</p>
                <p className="text-textSecondary text-sm mb-4">{edu.date}</p>
                <ul className="list-disc ml-5 space-y-2 text-textSecondary">
                  {edu.points.map((point, i) => (
                    <li key={i} className="text-sm leading-relaxed">
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutPage;