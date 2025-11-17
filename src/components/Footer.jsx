// components/Footer.jsx
import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="py-12 text-center border-t border-white/10">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-2 text-slate-400 mb-4">
            <span>Made with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <FiHeart className="text-red-400" />
            </motion.div>
            <span>by Kathish R</span>
          </div>
          
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Kathish R — Full Stack Developer Portfolio. 
            All rights reserved.
          </p>
          
          <div className="mt-4 text-slate-500 text-sm">
            <p>Built with React, Tailwind CSS, and Framer Motion</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}