import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Front-End Intern",
    company: "Platominds Services",
    period: "June 2024 - July 2024",
    location: "On-site",
    description: [
      "Designed and developed responsive web pages using HTML, CSS, and JavaScript",
      "Collaborated with the development team to implement interactive features",
      "Focused on creating user-friendly and visually appealing interfaces",
      "Contributed to debugging and troubleshooting to enhance functionality",
    ],
  },
  {
    title: "AWS AI-ML Virtual Internship",
    company: "AICTE x AWS Academy x EduSkills",
    period: "Jan 2024 - Mar 2024",
    location: "Virtual",
    description: [
      "Gained hands-on experience with AWS cloud services",
      "Built Python-based ML models and worked on AI projects",
      "Completed a capstone project under expert mentorship",
      "Earned certification in AI-ML Foundations and Cloud Computing",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      {/* Background Elements */}
      <div className="absolute right-0 top-1/2 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="relative pl-8 pb-12 last:pb-0"
            >
              {/* Timeline Line */}
              <div className="absolute left-0 top-2 bottom-0 w-px bg-gradient-to-b from-primary to-transparent" />
              
              {/* Timeline Dot */}
              <div className="absolute left-0 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary glow" />

              <div className="glass rounded-2xl p-6 md:p-8 hover:border-primary/50 transition-colors">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Briefcase className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-semibold">{exp.title}</h3>
                    </div>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                  
                  <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
