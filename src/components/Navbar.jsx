// components/Navbar.jsx
import { useState, useEffect } from "react";
import { FiSun, FiMoon, FiMenu, FiX, FiDownload } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["about", "experience", "projects", "skills", "contact"];

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Kathish_R_Resume.pdf';
    link.download = 'Kathish_R_FullStack_Developer_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 w-[90%] md:w-[70%] z-50 transition-all duration-300 ${
        scrolled ? "scale-95" : "scale-100"
      }`}
    >
      <nav className="rounded-2xl px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl flex justify-between items-center">
        <motion.h1 
          whileHover={{ scale: 1.05 }}
          className="text-xl font-bold tracking-wide bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          Kathish
        </motion.h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          {navItems.map((item) => (
            <motion.li key={item} whileHover={{ scale: 1.1 }}>
              <a
                href={`#${item}`}
                className="hover:text-cyan-400 transition-colors duration-300 relative group"
              >
                {item.toUpperCase()}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all group-hover:w-full"></span>
              </a>
            </motion.li>
          ))}
        </ul>

        {/* Right icons */}
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            {darkMode ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-blue-400" />}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleDownload}
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-cyan-500 text-black font-semibold rounded-xl hover:bg-cyan-400 transition-colors"
          >
            <FiDownload />
            Resume
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-2"
            onClick={() => setOpen(true)}
          >
            <FiMenu className="text-2xl" />
          </motion.button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md flex justify-end z-40"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              transition={{ type: "spring", damping: 25 }}
              className="w-80 bg-slate-900 h-full p-6 border-l border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold text-cyan-400">Menu</h2>
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <FiX size={24} className="text-white" />
                </button>
              </div>

              <ul className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <motion.li
                    key={item}
                    whileHover={{ x: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <a
                      href={`#${item}`}
                      onClick={() => setOpen(false)}
                      className="block py-3 text-lg text-white hover:text-cyan-400 transition-colors border-b border-white/10"
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDownload}
                className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-3 bg-cyan-500 text-black font-semibold rounded-xl hover:bg-cyan-400 transition-colors"
              >
                <FiDownload />
                Download Resume
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}