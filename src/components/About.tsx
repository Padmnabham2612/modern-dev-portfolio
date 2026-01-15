import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

const education = [
  {
    degree: "B.Tech - Computer Science & Engineering",
    institution: "Sharad Institute of Technology College of Engineering, Yadrav",
    year: "2022 - 2026",
  },
  {
    degree: "Higher Secondary Certification (HSC)",
    institution: "Willingdon College, Sangli",
    year: "2022",
  },
  {
    degree: "Secondary School Certification (SSC)",
    institution: "New English School & Jr. College, Shirala",
    year: "2020",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm a passionate Computer Science student with a strong foundation in software development 
              and a keen interest in Artificial Intelligence and Machine Learning. Currently pursuing my 
              B.Tech degree, I love transforming ideas into functional, user-friendly applications.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              My journey in tech has led me through diverse projects—from building AI-powered medical 
              diagnosis systems to developing mental health support platforms. I believe in writing clean, 
              efficient code and creating solutions that make a real impact.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Maharashtra, India</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-5 h-5 text-primary" />
                <span>Available for Opportunities</span>
              </div>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-semibold">Education</h3>
            </div>

            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-xl p-5 hover:border-primary/50 transition-colors"
              >
                <h4 className="font-semibold text-foreground mb-1">{edu.degree}</h4>
                <p className="text-muted-foreground text-sm mb-2">{edu.institution}</p>
                <span className="text-primary text-sm font-mono">{edu.year}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
