import { motion } from 'framer-motion';
import { 
  FaReact, FaNodeJs, FaPython, FaGitAlt, FaDocker, FaAws,
  FaHtml5, FaCss3Alt, FaJs, FaDatabase, FaTrophy, FaCertificate,
  FaExternalLinkAlt, FaGithub, FaStar, FaCode
} from 'react-icons/fa';
import { SiTypescript, SiMongodb, SiTailwindcss, SiNextdotjs, SiFirebase } from 'react-icons/si';
import './Dashboard.css';

const Dashboard = () => {
  const techStacks = [
    { name: 'React', icon: FaReact, color: '#61DAFB', level: 90 },
    { name: 'Node.js', icon: FaNodeJs, color: '#339933', level: 85 },
    { name: 'Python', icon: FaPython, color: '#3776AB', level: 88 },
    { name: 'JavaScript', icon: FaJs, color: '#F7DF1E', level: 92 },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6', level: 80 },
    { name: 'HTML5', icon: FaHtml5, color: '#E34F26', level: 95 },
    { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6', level: 90 },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248', level: 82 },
    { name: 'Git', icon: FaGitAlt, color: '#F05032', level: 88 },
    { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff', level: 78 },
    { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4', level: 85 },
    { name: 'Firebase', icon: SiFirebase, color: '#FFCA28', level: 75 },
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, user authentication, and admin dashboard.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: '🛒',
      github: '#',
      live: '#',
      featured: true
    },
    {
      title: 'AI Chat Application',
      description: 'Real-time chat application powered by AI with natural language processing capabilities.',
      tech: ['Python', 'FastAPI', 'React', 'OpenAI'],
      image: '🤖',
      github: '#',
      live: '#',
      featured: true
    },
    {
      title: 'Task Management System',
      description: 'Collaborative task management tool with real-time updates and team collaboration features.',
      tech: ['Next.js', 'Firebase', 'TypeScript'],
      image: '📋',
      github: '#',
      live: '#',
      featured: false
    },
    {
      title: 'Weather Dashboard',
      description: 'Beautiful weather application with location-based forecasts and interactive maps.',
      tech: ['React', 'Weather API', 'CSS3'],
      image: '🌤️',
      github: '#',
      live: '#',
      featured: false
    }
  ];

  const achievements = [
    {
      title: 'Hackathon Winner',
      description: 'First place in University Hackathon 2025',
      icon: FaTrophy,
      color: '#FFD700'
    },
    {
      title: 'AWS Certified',
      description: 'AWS Cloud Practitioner Certification',
      icon: FaCertificate,
      color: '#FF9900'
    },
    {
      title: 'Open Source',
      description: '50+ contributions to open source projects',
      icon: FaGithub,
      color: '#ffffff'
    },
    {
      title: 'Dean\'s List',
      description: 'Academic excellence recognition',
      icon: FaStar,
      color: '#4facfe'
    },
    {
      title: 'Coding Champion',
      description: 'Top 10 in National Coding Competition',
      icon: FaCode,
      color: '#f093fb'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <div className="dashboard-page">
      <div className="animated-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        <div className="grid-overlay"></div>
      </div>

      <motion.div
        className="dashboard-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Tech Stack Section */}
        <motion.section className="dashboard-section tech-section" variants={itemVariants}>
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-gradient">Tech Stack</span>
            </h2>
            <p className="section-subtitle">Technologies I work with</p>
          </div>

          <motion.div className="tech-grid" variants={containerVariants}>
            {techStacks.map((tech, index) => (
              <motion.div
                key={tech.name}
                className="tech-card"
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 10,
                  boxShadow: `0 20px 40px -15px ${tech.color}40`
                }}
                whileTap={{ scale: 0.95 }}
                custom={index}
              >
                <div className="tech-icon" style={{ color: tech.color }}>
                  <tech.icon />
                </div>
                <span className="tech-name">{tech.name}</span>
                <div className="skill-bar">
                  <motion.div
                    className="skill-fill"
                    style={{ background: tech.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${tech.level}%` }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  />
                </div>
                <span className="skill-level">{tech.level}%</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Projects Section */}
        <motion.section className="dashboard-section projects-section" variants={itemVariants}>
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-gradient">Projects</span>
            </h2>
            <p className="section-subtitle">Some things I've built</p>
          </div>

          <motion.div className="projects-grid" variants={containerVariants}>
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                className={`project-card ${project.featured ? 'featured' : ''}`}
                variants={cardVariants}
                whileHover={{ y: -10 }}
                custom={index}
              >
                {project.featured && <div className="featured-badge">Featured</div>}
                <div className="project-image">
                  <span className="project-emoji">{project.image}</span>
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-tag">{t}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <motion.a
                      href={project.github}
                      className="project-link"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaGithub /> Code
                    </motion.a>
                    <motion.a
                      href={project.live}
                      className="project-link primary"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaExternalLinkAlt /> Live
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Achievements Section */}
        <motion.section className="dashboard-section achievements-section" variants={itemVariants}>
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-gradient">Achievements</span>
            </h2>
            <p className="section-subtitle">Recognition & Accomplishments</p>
          </div>

          <motion.div className="achievements-grid" variants={containerVariants}>
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                className="achievement-card"
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: `0 20px 40px -15px ${achievement.color}40`
                }}
                custom={index}
              >
                <div className="achievement-icon" style={{ color: achievement.color }}>
                  <achievement.icon />
                </div>
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-description">{achievement.description}</p>
                <div className="achievement-glow" style={{ background: `radial-gradient(circle, ${achievement.color}20 0%, transparent 70%)` }}></div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>
      </motion.div>
    </div>
  );
};

export default Dashboard;
