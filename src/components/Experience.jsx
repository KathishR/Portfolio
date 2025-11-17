// components/Experience.jsx
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const jobs = [
  {
    company: "6F Tech",
    role: "Software Developer",
    period: "2024 – Present",
    details: [
      "Full Stack development using Django + Tailwind CSS",
      "Developed RPA HR Chatbot with NLP & Automation capabilities",
      "Integrated Razorpay Payment Gateway for payroll systems",
      "Designed and implemented REST API Architecture",
      "Deployed and maintained production applications",
    ],
    technologies: ["Django", "Python", "REST API", "Razorpay", "RPA", "NLP"],
  },
  {
    company: "Infinator",
    role: "Python Developer Intern",
    period: "Jan – Mar 2024",
    details: [
      "Backend automation & Python development",
      "Collaborated on software development workflows",
      "Gained hands-on experience in practical projects",
    ],
    technologies: ["Python", "Automation", "Backend"],
  },
];

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
          >
            Work <span className="text-cyan-400">Experience</span>
          </motion.h2>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-cyan-400/30 transform -translate-x-1/2"></div>

              {jobs.map((job, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className={`relative flex items-center mb-12 ${
                    i % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-cyan-400 rounded-full transform -translate-x-1/2 z-10"></div>

                  {/* Content */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`ml-12 md:ml-0 md:w-5/12 ${
                      i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                    }`}
                  >
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl shadow-2xl">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-semibold text-cyan-400">
                          {job.company}
                        </h3>
                        <span className="text-sm text-cyan-300 bg-cyan-400/10 px-3 py-1 rounded-full">
                          {job.period}
                        </span>
                      </div>

                      <h4 className="text-lg text-slate-300 mb-4 font-medium">
                        {job.role}
                      </h4>

                      <ul className="space-y-2 mb-4">
                        {job.details.map((d, idx) => (
                          <li
                            key={idx}
                            className="text-slate-400 flex items-start"
                          >
                            <span className="text-cyan-400 mr-2">▹</span>
                            {d}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {job.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-cyan-400/10 text-cyan-300 rounded-full text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}