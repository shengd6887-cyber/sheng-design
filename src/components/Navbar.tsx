import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  
  const navItems = [
    { name: '聖之境', id: 'home', path: '/' },
    { name: '幻之跡', id: 'portfolio', path: '/portfolio' },
    { name: '序之曲', id: 'process', path: '/' },
    { name: '譽之光', id: 'awards', path: '/awards' },
    { name: '創之域', id: 'tools', path: '/' },
    { name: '聯之契', id: 'contact', path: '/' },
  ];

  const handleNavClick = (path: string, id: string) => {
    setIsOpen(false);
    if (location.pathname === path) {
      if (id === 'home' && path === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      navigate(path);
      // Wait for navigation and then scroll if it's a section on home
      if (path === '/' && id !== 'home') {
        setTimeout(() => {
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 300);
      }
    }
  };

  return (
    <>
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 pt-[25px] pb-6 flex justify-between items-center mix-blend-difference"
      >
        <motion.div 
          whileHover={{ scale: 1.05, x: 5 }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
          className="text-lg md:text-xl font-serif tracking-[0.2em] text-champagne-gold cursor-pointer" 
          onClick={() => handleNavClick('/', 'home')}
        >
          SHENG DESIGN
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 lg:space-x-12">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ y: -2, color: '#D4AF37' }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              onClick={() => handleNavClick(item.path, item.id)}
              className={cn(
                "text-xs uppercase tracking-[0.3em] transition-colors duration-300",
                (location.pathname === item.path && item.path !== '/') || (location.pathname === '/' && item.path === '/') 
                  ? "text-champagne-gold" 
                  : "text-velvet-gray"
              )}
            >
              {item.name}
            </motion.button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="text-champagne-gold focus:outline-none p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-rock-black/95 backdrop-blur-md flex flex-col items-center justify-center pt-24"
          >
            <div className="flex flex-col items-center space-y-8 px-6 text-center">
              {navItems.map((item, i) => (
                <motion.button
                  key={`${item.id}-mobile`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNavClick(item.path, item.id)}
                  className={cn(
                    "text-lg uppercase tracking-[0.4em] py-2 transition-colors duration-300 font-serif",
                    (location.pathname === item.path && item.path !== '/') || (location.pathname === '/' && item.path === '/') 
                      ? "text-champagne-gold" 
                      : "text-velvet-gray"
                  )}
                >
                  {item.name}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
