// components/Projects.jsx
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "CMS – Canteen Management System",
    tech: ["Django", "MySQL", "Tailwind CSS", "REST API"],
    desc: "Automated canteen ordering, attendance, billing and reporting system with real-time dashboards and role-based access control.",
    image: "/api/placeholder/400/250",
    github: "https://github.com",
    live: "https://example.com",
    features: ["Automated Billing", "Real-time Reports", "Role-based Access", "PDF Generation"],
  },
  {
    title: "Guha-RPA HR Chatbot",
    tech: ["Django REST", "SpaCy NLP", "RPA", "WebSockets"],
    desc: "AI-powered HR chatbot for automating routine HR processes including attendance tracking, payroll queries, and employee management.",
    image: "/api/placeholder/400/250",
    github: "https://github.com",
    live: "https://example.com",
    features: ["NLP Processing", "RPA Automation", "Real-time Chat", "HR Integration"],
  },
  {
    title: "Payslip Generator",
    tech: ["Django", "Razorpay", "PDF", "MySQL"],
    desc: "Automated salary processing system with Razorpay payment integration, PDF generation, and secure transaction processing.",
    image: "/api/placeholder/400/250",
    github: "https://github.com",
    live: "https://example.com",
    features: ["Razorpay Integration", "PDF Generation", "Secure Transactions", "Automated Processing"],
  },
];

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-4 text-center"
          >
            Featured <span className="text-cyan-400">Projects</span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-xl text-slate-400 text-center mb-12 max-w-2xl mx-auto"
          >
            Here are some of my recent projects that showcase my skills and experience
          </motion.p>

          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden group hover:border-cyan-400/30 transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <div className="w-full h-48 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 flex items-center justify-center">
                    <div className="text-4xl">🚀</div>
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.github}
                      className="p-3 bg-white/20 rounded-full backdrop-blur-sm"
                    >
                      <FiGithub className="text-xl" />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.live}
                      className="p-3 bg-cyan-400 rounded-full"
                    >
                      <FiExternalLink className="text-xl text-black" />
                    </motion.a>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-cyan-400 mb-2">
                    {project.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-cyan-400/10 text-cyan-300 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="text-slate-300 mb-4 leading-relaxed">
                    {project.desc}
                  </p>

                  <div className="space-y-2">
                    {project.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-slate-400 text-sm">
                        <span className="text-cyan-400 mr-2">✓</span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}