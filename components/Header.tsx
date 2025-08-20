import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';
import { LogoIcon } from './icons/LogoIcon';
import { useAuth } from '../AuthContext';

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  categories: string[];
}

const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleDarkMode, categories }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const userMenuRef = useRef<HTMLDivElement>(null);
  const categoryMenuRef = useRef<HTMLDivElement>(null);

  const navLinkClasses = "px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700";
  const activeNavLinkClasses = "bg-gray-200 dark:bg-gray-700";

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setIsCategoryOpen(false);
    setIsUserMenuOpen(false);
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(event.target as Node)) {
        setIsCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2" onClick={closeAllMenus}>
              <LogoIcon />
              <span className="text-xl font-bold text-gray-800 dark:text-white">TechSavvy Insights</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={({ isActive }) => isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses}>Home</NavLink>
              <NavLink to="/posts" className={({ isActive }) => isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses}>All Posts</NavLink>
              <div className="relative" ref={categoryMenuRef}>
                <button onMouseEnter={() => setIsCategoryOpen(true)} onClick={() => setIsCategoryOpen(!isCategoryOpen)} className={navLinkClasses}>
                  Categories
                </button>
                {isCategoryOpen && (
                  <div onMouseLeave={() => setIsCategoryOpen(false)} className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5">
                    <div className="py-1" role="menu" aria-orientation="vertical">
                      {categories.map(cat => (
                        <Link key={cat} to={`/category/${cat}`} onClick={closeAllMenus} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700" role="menuitem">{cat}</Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <NavLink to="/tags" className={({ isActive }) => isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses}>Tags</NavLink>
              <NavLink to="/about" className={({ isActive }) => isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses}>About</NavLink>
              <NavLink to="/idea-generator" className={({ isActive }) => isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses}>Idea Generator</NavLink>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {currentUser ? (
              <div className="relative" ref={userMenuRef}>
                <button onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} className="flex items-center gap-2 p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary">
                  <span className="sr-only">Open user menu</span>
                  <img className="h-8 w-8 rounded-full" src={currentUser.avatarUrl} alt="user avatar" />
                </button>
                {isUserMenuOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none" role="menu" aria-orientation="vertical">
                    <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-600">
                      <p className="text-sm text-gray-900 dark:text-white">Signed in as</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{currentUser.name}</p>
                    </div>
                    <Link to={`/author/${currentUser.slug}`} onClick={closeAllMenus} className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700" role="menuitem">Your Profile</Link>
                    <Link to="/create" onClick={closeAllMenus} className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700" role="menuitem">Create Post</Link>
                    <Link to="/bookmarks" onClick={closeAllMenus} className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700" role="menuitem">My Bookmarks</Link>
                    <Link to="/settings" onClick={closeAllMenus} className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700" role="menuitem">Settings</Link>
                    {currentUser.role === 'admin' && (
                      <Link to="/ads" onClick={closeAllMenus} className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700" role="menuitem">Ad Management</Link>
                    )}
                    <button onClick={() => { logout(); closeAllMenus(); }} className="w-full text-left block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700" role="menuitem">Sign out</button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/login" className="px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-md">
                  Sign In
                </Link>
                <Link to="/register" className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-brand-primary hover:bg-teal-700">
                  Sign Up
                </Link>
              </div>
            )}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <SunIcon /> : <MoonIcon />}
            </button>
            <div className="-mr-2 flex md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} type="button" className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none" aria-controls="mobile-menu" aria-expanded="false">
                <span className="sr-only">Open main menu</span>
                <svg className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <svg className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" onClick={closeAllMenus} className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-gray-200 dark:bg-gray-700' : ''} text-gray-700 dark:text-gray-300`}>Home</NavLink>
            <NavLink to="/posts" onClick={closeAllMenus} className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-gray-200 dark:bg-gray-700' : ''} text-gray-700 dark:text-gray-300`}>All Posts</NavLink>
            <NavLink to="/tags" onClick={closeAllMenus} className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-gray-200 dark:bg-gray-700' : ''} text-gray-700 dark:text-gray-300`}>Tags</NavLink>
            <NavLink to="/about" onClick={closeAllMenus} className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-gray-200 dark:bg-gray-700' : ''} text-gray-700 dark:text-gray-300`}>About</NavLink>
            <NavLink to="/idea-generator" onClick={closeAllMenus} className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-gray-200 dark:bg-gray-700' : ''} text-gray-700 dark:text-gray-300`}>Idea Generator</NavLink>
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
              {currentUser ? (
                <>
                  <NavLink to={`/author/${currentUser.slug}`} onClick={closeAllMenus} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300">Your Profile</NavLink>
                  <NavLink to="/create" onClick={closeAllMenus} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300">Create Post</NavLink>
                  <NavLink to="/bookmarks" onClick={closeAllMenus} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300">My Bookmarks</NavLink>
                  <NavLink to="/settings" onClick={closeAllMenus} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300">Settings</NavLink>
                  <button onClick={() => { logout(); closeAllMenus(); }} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300">Logout</button>
                </>
              ) : (
                <>
                  <NavLink to="/login" onClick={closeAllMenus} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300">Sign In</NavLink>
                  <NavLink to="/register" onClick={closeAllMenus} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300">Sign Up</NavLink>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;