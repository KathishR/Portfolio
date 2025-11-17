// components/Skills.jsx
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const skillCategories = [
  {
    category: "Backend",
    skills: [
      { name: "Python", level: 90 },
      { name: "Django", level: 85 },
      { name: "REST API", level: 88 },
      { name: "MySQL", level: 80 },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "JavaScript", level: 75 },
      { name: "React", level: 70 },
      { name: "Tailwind CSS", level: 85 },
      { name: "HTML/CSS", level: 90 },
    ],
  },
  {
    category: "Tools & Others",
    skills: [
      { name: "Razorpay", level: 85 },
      { name: "RPA", level: 80 },
      { name: "NLP (SpaCy)", level: 75 },
      { name: "Git", level: 88 },
    ],
  },
];

export default function Skills() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="skills" className="py-20 relative">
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
            Technical <span className="text-cyan-400">Skills</span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-xl text-slate-400 text-center mb-12 max-w-2xl mx-auto"
          >
            Here's a comprehensive overview of my technical expertise and proficiency levels
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl"
              >
                <h3 className="text-2xl font-semibold text-cyan-400 mb-6 text-center">
                  {category.category}
                </h3>
                
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-2">
                        <span className="text-slate-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="text-cyan-400 font-semibold">
                          {skill.level}%
                        </span>
                      </div>
                      
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ duration: 1, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                          className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills Grid */}
          <motion.div
            variants={itemVariants}
            className="mt-16 max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-semibold text-cyan-400 mb-8 text-center">
              Additional Technologies
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Firebase", "WebSockets", "MinIO", "Sentry", 
                "Postman", "Jira", "Redmine", "Ollama"
              ].map((tech, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-xl text-center hover:border-cyan-400/30 transition-colors"
                >
                  <span className="text-slate-300">{tech}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}