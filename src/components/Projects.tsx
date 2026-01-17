import { motion } from "framer-motion";
import { ExternalLink, Github, Brain, Film, HeartPulse } from "lucide-react";

const projects = [
  {
    title: "AI-Powered Medical Diagnosis System",
    description:
      "A real-time medical diagnosis web app using Streamlit for an interactive UI and Python for backend processing. Implemented SVM, Logistic Regression, and Random Forest models to predict diseases based on user-inputted symptoms.",
    tech: ["Python", "Streamlit", "Scikit-learn", "SVM", "Random Forest"],
    icon: HeartPulse,
    color: "from-red-500/20 to-pink-500/20",
    liveUrl: "https://diagno-bot-cmjqvt2isttx65uhgzhg7e.streamlit.app/",
  },
  {
    title: "Comprehensive Mental Health Website",
    description:
      "A user-friendly web-based mental health support platform integrating an AI chatbot. Includes dynamic educational content and a doctor directory to promote awareness and accessibility.",
    tech: ["React.js", "JavaScript", "HTML/CSS", "AI Chatbot"],
    icon: Brain,
    color: "from-blue-500/20 to-cyan-500/20",
    liveUrl: "https://mantra-care-f37v.vercel.app/",
  },
  {
    title: "Movies Correlation Project",
    description:
      "Analyzed a movies dataset to uncover correlations between budget, gross revenue, genre, and ratings. Performed data cleaning, exploratory data analysis, and statistical correlation analysis.",
    tech: ["Python", "Pandas", "NumPy", "Data Visualization"],
    icon: Film,
    color: "from-purple-500/20 to-violet-500/20",
    liveUrl: "https://moviescorrelationproject-z6zu9nqtihdtvc3pckjxd7.streamlit.app/",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="group"
            >
              <div className="glass rounded-2xl overflow-hidden h-full hover:border-primary/50 transition-all duration-300">
                {/* Header with Icon */}
                <div className={`p-8 bg-gradient-to-br ${project.color} relative`}>
                  <div className="w-16 h-16 bg-background/80 backdrop-blur rounded-2xl flex items-center justify-center">
                    <project.icon className="w-8 h-8 text-primary" />
                  </div>
                  
                  {/* Floating Actions */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a 
                      href="https://github.com/Padmnhabam" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 bg-background/80 backdrop-blur rounded-lg hover:bg-background transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 bg-background/80 backdrop-blur rounded-lg hover:bg-background transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-secondary rounded-md text-xs font-mono text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
