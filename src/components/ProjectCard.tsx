import React from 'react';
import { motion } from 'framer-motion';
import { Github, Link as LinkIcon } from 'lucide-react';
import { fadeIn } from '../utils/motion';

interface Tag {
  name: string;
  color: string;
}

interface ProjectCardProps {
  index: number;
  name: string;
  description: string;
  tags: Tag[];
  image: string;
  source_code_link: string;
  live_demo_link?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  live_demo_link,
}) => {
  return (
    <motion.div
      variants={fadeIn('up', 'spring', index * 0.2, 0.75)}
      className="bg-gradient-to-tr from-purple-800 via-purple-700 to-pink-700 p-6 rounded-2xl shadow-xl flex flex-col h-full transition-transform transform hover:scale-105 hover:shadow-2xl"
    >
      <div className="relative w-full h-[230px] rounded-xl overflow-hidden group">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 flex justify-end m-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div
            onClick={() => window.open(source_code_link, '_blank')}
            className="bg-purple-900/70 hover:bg-purple-800 w-10 h-10 rounded-full flex justify-center items-center cursor-pointer transition-colors duration-300 mr-2"
            aria-label={`View ${name} source code on GitHub`}
          >
            <Github className="w-1/2 h-1/2 text-pink-300" />
          </div>
          {live_demo_link && (
            <div
              onClick={() => window.open(live_demo_link, '_blank')}
              className="bg-purple-900/70 hover:bg-purple-800 w-10 h-10 rounded-full flex justify-center items-center cursor-pointer transition-colors duration-300"
              aria-label={`View ${name} live demo`}
            >
              <LinkIcon className="w-1/2 h-1/2 text-pink-300" />
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex-grow">
        <h3 className="text-white font-bold text-[22px]">{name}</h3>
        <p className="mt-2 text-purple-200 text-[14px]">{description}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <p key={`${name}-${tag.name}`} className={`text-[14px] ${tag.color}`}>
            #{tag.name}
          </p>
        ))}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
