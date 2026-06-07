import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Brain, 
  Database, 
  BarChart3, 
  ExternalLink, 
  Trophy, 
  Users, 
  Briefcase,
  GraduationCap
} from 'lucide-react';

const GithubIcon = ({ size = 16, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const typewriterWords = ["Gen-AI Systems", "RAG Pipelines", "Analytical Tools", "Full-Stack Web Apps"];

const skillsData = [
  { name: 'GenAI', cat: 'genai', icon: Brain },
  { name: 'Generative AI', cat: 'genai', icon: Brain },
  { name: 'Machine Learning', cat: 'genai', icon: Brain },
  { name: 'Python', cat: 'genai', icon: Code2 },
  { name: 'Data Structure', cat: 'genai', icon: Code2 },
  { name: 'Problem-Solving', cat: 'genai', icon: Code2 },
  { name: 'React', cat: 'dev', icon: Code2 },
  { name: 'Next.js', cat: 'dev', icon: Code2 },
  { name: 'Node.js', cat: 'dev', icon: Code2 },
  { name: 'JavaScript', cat: 'dev', icon: Code2 },
  { name: 'TypeScript', cat: 'dev', icon: Code2 },
  { name: 'Express JS', cat: 'dev', icon: Code2 },
  { name: 'MongoDB', cat: 'dev', icon: Database },
  { name: 'MySQL', cat: 'dev', icon: Database },
  { name: 'SQL', cat: 'dev', icon: Database },
  { name: 'NoSQL', cat: 'dev', icon: Database },
  { name: 'Prisma ORM', cat: 'dev', icon: Database },
  { name: 'HTML', cat: 'dev', icon: Code2 },
  { name: 'CSS', cat: 'dev', icon: Code2 },
  { name: 'Tailwind CSS', cat: 'dev', icon: Code2 },
  { name: 'Framer Motion', cat: 'dev', icon: Code2 },
  { name: 'Git and Github', cat: 'dev', icon: GithubIcon },
  { name: 'Analytics', cat: 'analytics', icon: BarChart3 },
  { name: 'Excel', cat: 'analytics', icon: BarChart3 },
  { name: 'Matplotlib', cat: 'analytics', icon: BarChart3 },
  { name: 'Pandas', cat: 'analytics', icon: BarChart3 },
  { name: 'NumPy', cat: 'analytics', icon: BarChart3 },
];

const projectsData = [
  {
    title: 'News Credibility Analyzer',
    category: 'gen-ai',
    catLabel: 'Gen-AI',
    desc: 'An intelligent NLP system designed to audit news veracity, leveraging ML classifiers and semantic verification techniques to limit misinformation footprint.',
    github: 'https://github.com/ganga-300/News_credibility_Analyzer.git',
    live: 'https://news-credibility-analyzer.vercel.app'
  },
  {
    title: 'Contract Risk Analyzer',
    category: 'gen-ai',
    catLabel: 'Gen-AI',
    desc: 'Automated legal intelligence tool utilizing RAG capabilities to flag liabilities, verify indemnity conditions, and extract risk metrics in legal contracts.',
    github: 'https://github.com/w41k3r77020-code/Contract_Risk_Analysis.git',
    live: 'https://your-app-link.streamlit.app'
  },
  {
    title: 'Staywise',
    category: 'dva',
    catLabel: 'Data & Visual Analytics',
    desc: 'Interactive lodging analytics ecosystem visualizing optimal location selections, cost analysis, and customer feedback trends.',
    github: 'https://github.com/ganga-300/SectionB_G-1_StayWise.git'
  },
  {
    title: 'Road Traffic Accidents',
    category: 'dva',
    catLabel: 'Data & Visual Analytics',
    desc: 'Deep visual analytics engine tracking crash indicators, weather correlation, and spatial heatmaps to enhance safety measures.',
    github: 'https://github.com/ka-ori/Road_Traffic_Accidents.git'
  },
  {
    title: 'Study Stuff',
    category: 'web',
    catLabel: 'Web Development',
    desc: 'Backend platform supporting dynamic transactions, inventory monitoring, and user auth frameworks for an educational e-commerce model.',
    github: 'https://github.com/ganga-300/E-commerce-platform-BE.git',
    live: 'https://e-commerce-platform-be-gray.vercel.app'
  }
];

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [projectFilter, setProjectFilter] = useState('all');
  const [skillsFilter, setSkillsFilter] = useState('all');
  const [typewriterText, setTypewriterText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const currentWord = typewriterWords[wordIdx];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypewriterText(currentWord.substring(0, charIdx - 1));
        setCharIdx(prev => prev - 1);
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypewriterText(currentWord.substring(0, charIdx + 1));
        setCharIdx(prev => prev + 1);
      }, 100);
    }

    if (!isDeleting && charIdx === currentWord.length) {
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && charIdx === 0) {
      setIsDeleting(false);
      setWordIdx(prev => (prev + 1) % typewriterWords.length);
    }

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, wordIdx]);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'skills', 'projects', 'journey', 'extracurriculars'];
      let current = 'about';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 250) {
          current = section;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Framer Motion reveal configuration
  const revealVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.4, ease: 'easeOut' }
    }
  };

  return (
    <>
      {/* Ambient background glows */}
      <div className="ambient-glows">
        <div className="glow-1"></div>
        <div className="glow-2"></div>
      </div>

      {/* Header */}
      <header>
        <div className="nav-container">
          <a href="#" className="logo">GANGA<span>.</span></a>
          <nav>
            <ul>
              <li><a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a></li>
              <li><a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Skills</a></li>
              <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Projects</a></li>
              <li><a href="#journey" className={activeSection === 'journey' ? 'active' : ''}>Journey</a></li>
              <li><a href="#extracurriculars" className={activeSection === 'extracurriculars' ? 'active' : ''}>Outreach</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="hero">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-subtitle">Welcome to my universe</div>
          <h1 className="hero-title">Hi, I'm <span>Ganga</span></h1>
          <div className="hero-typewriter">
            I build&nbsp;<span style={{ color: 'var(--accent-color)', fontWeight: 700 }}>{typewriterText}</span>
            <span className="cursor" style={{ borderRight: '2px solid var(--accent-color)', animation: 'blink 0.75s step-end infinite' }}>&nbsp;</span>
          </div>
          <p className="hero-desc">
            An AI/ML enthusiast focused on engineering robust, end-to-end Generative AI products, analytics engines, and modern full-stack web architectures.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#journey" className="btn btn-secondary">My Journey</a>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <motion.section 
        id="about" 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={revealVariants}
      >
        <h2 className="section-title">Professional <span>Summary</span></h2>
        <div className="about-grid">
          <div className="about-text glass-card">
            <p>
              I am an AI/ML enthusiast with hands-on experience in building LLM-powered applications using advanced architectures like RAG pipelines, LangChain, LangGraph, Hugging Face, and vector databases (ChromaDB/FAISS).
            </p>
            <p>
              Skilled in Python and NLP, I focus on transforming theoretical AI models into end-to-end Generative AI systems designed to solve real-world problems. I combine my core technical abilities with web-development capabilities to build fast, functional client interfaces.
            </p>
          </div>
          <div className="stats-grid">
            <motion.div className="stat-item glass-card" whileHover={{ scale: 1.02 }}>
              <div className="stat-number">350+</div>
              <div className="stat-label">LeetCode Problems Solved</div>
            </motion.div>
            <motion.div className="stat-item glass-card" whileHover={{ scale: 1.02 }}>
              <div className="stat-number">5+</div>
              <div className="stat-label">Production & Analytic Projects</div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section 
        id="skills"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={revealVariants}
      >
        <h2 className="section-title">My <span>Toolkit</span></h2>
        <div className="skills-wrapper">
          <div className="filters-container">
            <button className={`filter-btn ${skillsFilter === 'all' ? 'active' : ''}`} onClick={() => setSkillsFilter('all')}>All Skills</button>
            <button className={`filter-btn ${skillsFilter === 'genai' ? 'active' : ''}`} onClick={() => setSkillsFilter('genai')}>Gen-AI & ML</button>
            <button className={`filter-btn ${skillsFilter === 'dev' ? 'active' : ''}`} onClick={() => setSkillsFilter('dev')}>Web Dev & Databases</button>
            <button className={`filter-btn ${skillsFilter === 'analytics' ? 'active' : ''}`} onClick={() => setSkillsFilter('analytics')}>Data & Analytics</button>
          </div>

          <motion.div 
            className="skills-grid"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence mode="popLayout">
              {skillsData
                .filter(skill => skillsFilter === 'all' || skill.cat === skillsFilter)
                .map((skill, index) => {
                  const IconComponent = skill.icon;
                  return (
                    <motion.div 
                      key={skill.name}
                      layout
                      variants={cardVariants}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="skill-tag"
                      whileHover={{ y: -2, borderColor: 'var(--accent-color)' }}
                    >
                      <IconComponent size={14} className="skill-icon" style={{ color: 'var(--accent-color)' }} />
                      <span>{skill.name}</span>
                    </motion.div>
                  );
                })
              }
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section 
        id="projects"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={revealVariants}
      >
        <h2 className="section-title">Featured <span>Projects</span></h2>
        <div className="filters-container">
          <button className={`filter-btn ${projectFilter === 'all' ? 'active' : ''}`} onClick={() => setProjectFilter('all')}>All Projects</button>
          <button className={`filter-btn ${projectFilter === 'gen-ai' ? 'active' : ''}`} onClick={() => setProjectFilter('gen-ai')}>Generative AI</button>
          <button className={`filter-btn ${projectFilter === 'dva' ? 'active' : ''}`} onClick={() => setProjectFilter('dva')}>Data & Analytics</button>
          <button className={`filter-btn ${projectFilter === 'web' ? 'active' : ''}`} onClick={() => setProjectFilter('web')}>Web Development</button>
        </div>

        <motion.div 
          className="projects-grid"
          layout
        >
          <AnimatePresence mode="popLayout">
            {projectsData
              .filter(proj => projectFilter === 'all' || proj.category === projectFilter)
              .map((proj) => (
                <motion.div 
                  key={proj.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card project-card"
                  whileHover={{ y: -4, borderColor: 'var(--card-hover-border)' }}
                >
                  <span className="project-category">{proj.catLabel}</span>
                  <h3 className="project-title">{proj.title}</h3>
                  <p className="project-desc">{proj.desc}</p>
                  <div className="project-links">
                    <a href={proj.github} target="_blank" rel="noreferrer" className="project-link-btn">
                      <GithubIcon size={16} /> GitHub
                    </a>
                    {proj.live && (
                      <a href={proj.live} target="_blank" rel="noreferrer" className="project-link-btn">
                        <ExternalLink size={16} /> Live Link
                      </a>
                    )}
                  </div>
                </motion.div>
              ))
            }
          </AnimatePresence>
        </motion.div>
      </motion.section>

      {/* Journey Section */}
      <motion.section 
        id="journey"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={revealVariants}
      >
        <h2 className="section-title">Academic <span>Journey</span></h2>
        <div className="timeline">
          
          <div className="timeline-item left">
            <div className="timeline-content glass-card">
              <div className="timeline-date">Jul 2024 - Aug 2028</div>
              <h3 className="timeline-title"><GraduationCap size={16} style={{ verticalAlign: 'middle', marginRight: '6px', color: 'var(--accent-color)' }} /> Bachelor of Technology</h3>
              <div className="timeline-school">Newton School of Technology, Rishihood University</div>
              <div className="timeline-score">CGPA: 8.0</div>
            </div>
          </div>

          <div className="timeline-item right">
            <div className="timeline-content glass-card">
              <div className="timeline-date">Apr 2022 - Aug 2024</div>
              <h3 className="timeline-title"><Briefcase size={16} style={{ verticalAlign: 'middle', marginRight: '6px', color: 'var(--accent-color)' }} /> Intermediate (Class XII)</h3>
              <div className="timeline-school">SL Memorial Senior Secondary School</div>
              <div className="timeline-score">Score: 81%</div>
            </div>
          </div>

          <div className="timeline-item left">
            <div className="timeline-content glass-card">
              <div className="timeline-date">Apr 2020 - Apr 2021</div>
              <h3 className="timeline-title"><Briefcase size={16} style={{ verticalAlign: 'middle', marginRight: '6px', color: 'var(--accent-color)' }} /> Matriculation (Class X)</h3>
              <div className="timeline-school">Alpha English High School</div>
              <div className="timeline-score">Score: 97%</div>
            </div>
          </div>

        </div>
      </motion.section>

      {/* Extracurriculars Section */}
      <motion.section 
        id="extracurriculars"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={revealVariants}
      >
        <h2 className="section-title">Beyond <span>Engineering</span></h2>
        <div className="extra-grid">
          
          <motion.div className="glass-card extra-card" whileHover={{ y: -4, borderColor: 'var(--card-hover-border)' }}>
            <div className="extra-icon"><Users size={24} /></div>
            <h3 className="extra-title">DamRU Fest 2025</h3>
            <div className="extra-role">Director of Outreach</div>
            <ul className="extra-bullets">
              <li>Drove 900+ paid registrations through strategic outreach, collaborations, and on-ground promotions.</li>
              <li>Led and mentored a team of 12 members, assigning targets and coordinating execution.</li>
            </ul>
          </motion.div>

          <motion.div className="glass-card extra-card" whileHover={{ y: -4, borderColor: 'var(--card-hover-border)' }}>
            <div className="extra-icon"><Trophy size={24} /></div>
            <h3 className="extra-title">IdeaVerse Startup Hackathon</h3>
            <div className="extra-role">Finalist (GDG)</div>
            <ul className="extra-bullets">
              <li>Showcased an innovative startup idea demonstrating entrepreneurial skills, business intelligence, and technical design.</li>
              <li>Competed among top regional teams solving complex modern ecosystem hurdles.</li>
            </ul>
          </motion.div>

        </div>
      </motion.section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <a href="#" className="logo">GANGA<span>.</span></a>
          <p className="footer-text">© 2026 Ganga. Designed with high-performance animations and minimal dark aesthetics.</p>
        </div>
      </footer>
    </>
  );
}
