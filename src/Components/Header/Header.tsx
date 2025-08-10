import React, { useState, useEffect } from 'react';
import i18n from '../../i18/i18';
import logo from '../../assets/Logo.svg';
import lang from '../../assets/Frame.svg';
import moon from '../../assets/Vector.svg';
import lightMoon from '../../assets/Vector2.svg';
import user from '../../assets/Avatar.svg';
import DropDownList from './DropDownList';
import lightLang from '../../assets/Lang.svg';

const Header: React.FC = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // On mount, read localStorage and set theme accordingly
  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
      document.documentElement.classList.add('dark');
      setTheme('dark');
    } else {
      document.documentElement.classList.remove('dark');
      setTheme('light');
    }
  }, []);

  // Whenever theme changes, update html class and localStorage
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const themeToggle = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleLanguage = () => {
    if (!i18n.isInitialized) return;

    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang).then(() => {
      document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = newLang;
    });
  };

  return (
    <div className="flex justify-between items-center px-6 py-4 dark:bg-[#1F0806] h-16 box-border md:px-4 md:h-14 transition-all opacity-1000">
      <img
        src={logo}
        alt="logo"
        style={{ width: '92.5px', height: '28px' }}
      />
      <div className="flex gap-4 sm:gap-5 md:gap-4 items-center">
        {/* Language Toggle */}
        <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-6 md:h-6">
          <img
            src={theme === 'dark' ? lightLang : lang}
            alt="language"
            className="cursor-pointer hover:opacity-80 w-full h-full"
            onClick={toggleLanguage}
          />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={themeToggle}
          className="relative w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 cursor-pointer"
          aria-label="Toggle theme"
        >
          <img
            src={lightMoon}
            alt="Light moon icon"
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${theme === 'dark' ? 'opacity-100' : 'opacity-0'
              }`}
          />
          <img
            src={moon}
            alt="Moon icon"
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${theme === 'light' ? 'opacity-100' : 'opacity-0'
              }`}
          />
        </button>

        <div className="relative w-6 h-6 sm:w-7 sm:h-7">
          <img
            src={user}
            alt="user"
            className="cursor-pointer hover:opacity-80 w-full h-full"
            onClick={() => setShowDropdown(prev => !prev)}
          />
          {showDropdown && <DropDownList />}
        </div>
      </div>
    </div>
  );
};

export default Header;
