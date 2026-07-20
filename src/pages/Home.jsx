import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Linkedin, Github, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import roshniImg from '../assets/roshni.jpg';

const skillsList = ['Data Analyst', 'SQL Developer', 'Power BI Specialist', 'Python Programmer', 'BI Enthusiast'];

const Home = () => {
  const [typedText, setTypedText] = useState('');
  const [skillIndex, setSkillIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    let timer;
    const currentFullText = skillsList[skillIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const handleType = () => {
      if (!isDeleting) {
        setTypedText(currentFullText.substring(0, typedText.length + 1));
        if (typedText === currentFullText) {
          timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before delete
        }
      } else {
        setTypedText(currentFullText.substring(0, typedText.length - 1));
        if (typedText === '') {
          setIsDeleting(false);
          setSkillIndex((prev) => (prev + 1) % skillsList.length);
        }
      }
    };

    if (typedText !== currentFullText || isDeleting) {
      timer = setTimeout(handleType, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, skillIndex]);

  // GSAP Animated Counters
  const counter1Ref = useRef(null);
  const counter2Ref = useRef(null);
  const counter3Ref = useRef(null);
  const counter4Ref = useRef(null);

  useEffect(() => {
    const animateCounter = (ref, target) => {
      if (!ref.current) return;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.8,
        ease: 'power2.out',
        onUpdate: () => {
          if (ref.current) {
            ref.current.innerText = Math.floor(obj.val);
          }
        },
      });
    };

    animateCounter(counter1Ref, 2);   // Years of Experience
    animateCounter(counter2Ref, 15);  // Projects completed
    animateCounter(counter3Ref, 25);  // Dashboards Built
    animateCounter(counter4Ref, 5);   // Core Certifications
  }, []);

  const skillCategories = [
    {
      title: 'Programming',
      skills: ['Python', 'SQL', 'R (Statistical)']
    },
    {
      title: 'Data Analysis',
      skills: ['Data Cleaning', 'Exploratory Data Analysis (EDA)', 'Statistical Analysis', 'Data Wrangling']
    },
    {
      title: 'Visualization',
      skills: ['Power BI', 'Tableau', 'Excel Dashboards', 'Matplotlib', 'Seaborn']
    },
    {
      title: 'Databases',
      skills: ['MySQL', 'PostgreSQL', 'MS SQL Server']
    },
    {
      title: 'Tools & Workflows',
      skills: ['Jupyter Notebook', 'Git & GitHub', 'VS Code', 'Excel (Advanced)', 'DAX']
    }
  ];

  return (
    <div className="pb-16 w-full">
      
      {/* Hero Section Wrapper with soothing gray background and shape divider */}
      <div className="relative bg-hero-theme pt-24 md:pt-32 pb-24 md:pb-36 overflow-hidden w-full">
        {/* Decorative Floating Element */}
        <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-brand/5 blur-3xl -z-10 pointer-events-none" />
        <div className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-brand/5 blur-3xl -z-10 pointer-events-none" />

        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content */}
          <div className="md:col-span-7 flex flex-col space-y-6 text-left">
            
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 rounded-full border border-border-main bg-bg-card px-4 py-1.5 w-fit"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-txt-muted">Available for Opportunities</span>
            </motion.div>

            {/* Name & Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold tracking-tight text-txt-main leading-tight"
            >
              Roshni Rathor
            </motion.h1>

            {/* Typing Effect Subheadline */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl font-mono text-brand font-semibold h-8"
            >
              I am a <span className="underline decoration-brand/30">{typedText}</span>
              <span className="animate-pulse">|</span>
            </motion.div>

            {/* Short Bio */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base md:text-lg text-txt-muted max-w-2xl leading-relaxed"
            >
              A detail-oriented **Data Analyst** specializing in translating raw database schemas into strategic corporate insights and dynamic visual reports. Focused on building high-performance queries, optimizing ETL pipelines, and delivering boardroom-ready executive dashboards.
            </motion.p>

            {/* Call to Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link 
                to="/projects" 
                className="inline-flex items-center space-x-2 rounded-lg bg-brand text-bg-main px-6 py-3 text-sm font-medium hover:bg-brand-hover transition-colors shadow-sm"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              
              <a 
                href="/resume.pdf" 
                download
                className="inline-flex items-center space-x-2 rounded-lg border border-border-main bg-bg-card text-txt-main px-6 py-3 text-sm font-medium hover:bg-glow transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center space-x-6 pt-4 text-txt-muted"
            >
              <a href="https://linkedin.com/in/roshnirathor" target="_blank" rel="noreferrer" className="hover:text-brand transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://github.com/roshnirathor" target="_blank" rel="noreferrer" className="hover:text-brand transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://kaggle.com/roshnirathor" target="_blank" rel="noreferrer" className="hover:text-brand font-bold text-sm tracking-tighter transition-colors">
                KAGGLE
              </a>
              <a href="mailto:roshnirathor@gmail.com" className="hover:text-brand transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </motion.div>
          </div>

          {/* Hero Right Image */}
          <div className="md:col-span-5 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-72 h-96 md:w-80 md:h-[420px] rounded-2xl overflow-hidden shadow-2xl border-4 border-bg-card"
            >
              <img 
                src={roshniImg} 
                alt="Roshni Rathor portrait" 
                className="w-full h-full object-cover object-top filter contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </motion.div>
          </div>

        </section>

        {/* Wavy Shape Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg 
            data-name="Layer 1" 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none" 
            className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[90px] text-bg-main"
          >
            <path 
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,87.43,26.54,166.49,48.06,244.62,70.78,321.39,56.44Z" 
              fill="currentColor"
            />
          </svg>
        </div>

      </div>

      {/* Metrics Section */}
      <section className="mx-auto max-w-7xl px-6 md:px-12 mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border border-border-main bg-bg-card rounded-2xl p-8 shadow-premium">
          
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-bold tracking-tight text-txt-main flex items-baseline">
              <span ref={counter1Ref}>0</span><span>+</span>
            </span>
            <span className="text-xs md:text-sm text-txt-muted mt-2 font-medium">Years of Experience</span>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-bold tracking-tight text-txt-main flex items-baseline">
              <span ref={counter2Ref}>0</span><span>+</span>
            </span>
            <span className="text-xs md:text-sm text-txt-muted mt-2 font-medium">Projects Delivered</span>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-bold tracking-tight text-txt-main flex items-baseline">
              <span ref={counter3Ref}>0</span><span>+</span>
            </span>
            <span className="text-xs md:text-sm text-txt-muted mt-2 font-medium">BI Dashboards Built</span>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-bold tracking-tight text-txt-main flex items-baseline">
              <span ref={counter4Ref}>0</span><span>+</span>
            </span>
            <span className="text-xs md:text-sm text-txt-muted mt-2 font-medium">Industry Certifications</span>
          </div>

        </div>
      </section>

      {/* About Me Section */}
      <section className="mx-auto max-w-7xl px-6 md:px-12 mt-24 scroll-reveal">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Title */}
          <div className="md:col-span-4 text-left">
            <h2 className="text-3xl font-bold tracking-tight text-txt-main">About Me</h2>
            <div className="h-1 w-12 bg-brand mt-4 rounded" />
          </div>

          {/* Column 2: Details */}
          <div className="md:col-span-8 text-left space-y-6 text-txt-muted leading-relaxed">
            <p>
              I am a structured thinker and data explorer with a passion for uncovering hidden business trends in large datasets. With a strong analytical foundation, I design clean end-to-end data processing pipelines, from database design and SQL querying to interactive executive-level dashboards in Power BI and Tableau.
            </p>
            <p>
              My professional journey is centered around turning unstructured noise into structured business decisions. I enjoy finding optimization opportunities in database architectures, writing clean and fast SQL code, and leveraging Python libraries (Pandas, Matplotlib, Seaborn) to execute detailed Exploratory Data Analysis.
            </p>
            <p>
              Whether it is building interactive retail performance analytics, analyzing customer churn, or consolidating company-wide HR metrics, my goal is to deliver actionable data points that help stakeholders drive efficiency and accelerate growth.
            </p>
          </div>

        </div>
      </section>

      {/* Skills Section */}
      <section className="mx-auto max-w-7xl px-6 md:px-12 mt-24 scroll-reveal">
        <div className="text-left mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-txt-main">Technical Skills</h2>
          <div className="h-1 w-12 bg-brand mt-4 rounded" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div 
              key={category.title} 
              className="border border-border-main bg-bg-card rounded-xl p-6 shadow-premium hover:shadow-premium-hover transition-all duration-300 hover:-translate-y-1 text-left flex flex-col"
            >
              <h3 className="text-lg font-semibold text-txt-main mb-4 border-b border-border-main/50 pb-2">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="text-xs font-mono bg-bg-main border border-border-main text-txt-main px-3 py-1.5 rounded-md hover:border-brand/40 hover:bg-glow transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
