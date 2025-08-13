import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Code } from 'lucide-react';
import { navLinks } from '../constants';

const Navbar: React.FC = () => {
  const [active, setActive] = useState<string>('');
  const [toggle, setToggle] = useState<boolean>(false);

  return (
    <nav className="w-full flex items-center py-5 px-6 sm:px-16 fixed top-0 z-20 bg-background/90 backdrop-blur-sm shadow-lg">
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive('');
            window.scrollTo(0, 0);
          }}
        >
          <Code className="w-8 h-8 text-primary" />
          <p className="text-white text-[20px] font-bold cursor-pointer flex">
            Shruti Shingare &nbsp;<span className="sm:block hidden">| Portfolio</span>
          </p>
        </Link>

        <ul className="list-none hidden sm:flex flex-row gap-10">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title ? 'text-primary' : 'text-textSecondary'
              } hover:text-primary transition-colors duration-300 text-[18px] font-medium cursor-pointer`}
              onClick={() => setActive(link.title)}
            >
              <Link to={link.path}>{link.title}</Link>
            </li>
          ))}
        </ul>

        <div className="sm:hidden flex flex-1 justify-end items-center">
          {toggle ? (
            <X className="w-[28px] h-[28px] object-contain cursor-pointer text-white" onClick={() => setToggle(!toggle)} />
          ) : (
            <Menu className="w-[28px] h-[28px] object-contain cursor-pointer text-white" onClick={() => setToggle(!toggle)} />
          )}

          <div
            className={`${
              !toggle ? 'hidden' : 'flex'
            } p-6 bg-surface absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl shadow-lg`}
          >
            <ul className="list-none flex justify-end items-start flex-col gap-4">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`${
                    active === link.title ? 'text-primary' : 'text-textSecondary'
                  } font-poppins font-medium cursor-pointer text-[16px]`}
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(link.title);
                  }}
                >
                  <Link to={link.path}>{link.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
