import { Briefcase, GraduationCap, Award, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: 'Junior Data Analyst',
      company: 'Apex Analytics Corp',
      duration: 'June 2025 - Present',
      location: 'New Delhi, India',
      type: 'Job',
      responsibilities: [
        'Query large SQL databases to produce weekly customer retention reports for business stakeholders.',
        'Build and maintain 12+ Power BI dashboards tracking sales metrics and Cost of Goods Sold (COGS).',
        'Automate data import scripts from client email APIs into internal SQL databases using Python and cron jobs.',
        'Collaborate with product teams to clean, segment, and model user interaction logs containing 2M+ monthly entries.'
      ],
      achievements: [
        'Reduced report compile runtime by 22% by writing optimized SQL Common Table Expressions (CTEs) and indexes.',
        'Identified $40k yearly saving opportunity by isolating low-margin product lines in sales performance visualizations.'
      ],
      tech: ['SQL', 'Power BI', 'Python', 'PostgreSQL', 'Git']
    },
    {
      id: 2,
      role: 'Data Analyst Intern',
      company: 'Zenith Logistics',
      duration: 'Jan 2025 - May 2025',
      location: 'Noida, India',
      type: 'Internship',
      responsibilities: [
        'Conducted Exploratory Data Analysis (EDA) on delivery transit times and fuel surcharge datasets.',
        'Redesigned legacy Excel sheets into clean, dynamic Pivot Tables and connected charts.',
        'Prepared visual slide decks for executive board members representing quarterly logistics throughput.'
      ],
      achievements: [
        'Pinpointed fuel consumption patterns that helped logistics dispatchers reduce travel mileage by 6%.'
      ],
      tech: ['Excel (Advanced)', 'Python', 'Pandas', 'Matplotlib']
    }
  ];

  const freelanceProjects = [
    {
      id: 1,
      title: 'E-commerce Revenue Visualizer',
      client: 'Trendify Fashion',
      duration: 'Sep 2024 - Nov 2024',
      description: 'Engineered an end-to-end data pipelines consolidating Shopify sales, returns, and ad campaigns into a single unified dashboard.',
      achievements: 'Provided client with clear visual cost-per-acquisition (CPA) graphs, saving them 5 hours of manual report preparation per week.',
      tech: ['Tableau', 'MySQL', 'Python']
    },
    {
      id: 2,
      title: 'HR Employee Exit Survey Analysis',
      client: 'ScaleUp Consulting',
      duration: 'Jun 2024 - Aug 2024',
      description: 'Cleaned and structured exit interview transcripts and surveys to find correlation between compensation levels and tenure.',
      achievements: 'Uncovered key retention factors resulting in a recommended salary band adjustment for mid-level developers.',
      tech: ['Python', 'NLTK', 'Pandas', 'Seaborn']
    }
  ];

  const certifications = [
    {
      name: 'Google Data Analytics Professional Certificate',
      issuer: 'Google (via Coursera)',
      date: 'Dec 2024',
      url: '#'
    },
    {
      name: 'Microsoft Certified: Power BI Data Analyst Associate (PL-300)',
      issuer: 'Microsoft',
      date: 'Feb 2025',
      url: '#'
    },
    {
      name: 'SQL for Data Science',
      issuer: 'University of California, Davis',
      date: 'Oct 2024',
      url: '#'
    },
    {
      name: 'Python for Data Analysis & Visualization',
      issuer: 'IBM',
      date: 'Nov 2024',
      url: '#'
    },
    {
      name: 'Tableau Desktop Specialist',
      issuer: 'Tableau',
      date: 'Jan 2025',
      url: '#'
    }
  ];

  return (
    <div className="pt-24 md:pt-32 pb-16">
      <div className="mx-auto max-w-5xl px-6 md:px-12">
        
        {/* Page Title */}
        <div className="text-left mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-txt-main">Work Experience</h1>
          <p className="text-base text-txt-muted mt-2 max-w-xl">
            My career timeline, industrial internships, freelance consultant projects, and verified certifications.
          </p>
          <div className="h-1 w-12 bg-brand mt-4 rounded" />
        </div>

        {/* Timeline Section */}
        <div className="relative text-left border-l-2 border-border-main ml-4 md:ml-6 pl-8 md:pl-10 space-y-12">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative scroll-reveal">
              {/* Timeline Icon Node */}
              <span className="absolute -left-[45px] md:-left-[53px] top-1.5 flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full bg-bg-card border-2 border-brand text-brand">
                <Briefcase className="h-4.5 w-4.5" />
              </span>

              {/* Card Container */}
              <div className="border border-border-main bg-bg-card rounded-xl p-6 md:p-8 shadow-premium hover:shadow-premium-hover transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-txt-main tracking-tight">{exp.role}</h3>
                    <span className="text-sm font-medium text-brand">{exp.company}</span>
                  </div>
                  <div className="flex flex-col sm:items-end text-xs text-txt-muted space-y-1">
                    <span className="flex items-center"><Calendar className="h-3.5 w-3.5 mr-1" /> {exp.duration}</span>
                    <span className="flex items-center"><MapPin className="h-3.5 w-3.5 mr-1" /> {exp.location}</span>
                  </div>
                </div>

                {/* Job Duties */}
                <div className="space-y-3 mb-6">
                  <h4 className="text-xs font-bold text-txt-main uppercase tracking-widest">Key Responsibilities</h4>
                  <ul className="list-disc list-inside text-sm text-txt-muted space-y-2 leading-relaxed pl-1">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="indent-[-10px] pl-[10px]">{resp}</li>
                    ))}
                  </ul>
                </div>

                {/* Achievements */}
                <div className="space-y-3 mb-6 border-t border-border-main/50 pt-4">
                  <h4 className="text-xs font-bold text-txt-main uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Key Achievements</h4>
                  <ul className="text-sm text-txt-muted space-y-2 leading-relaxed">
                    {exp.achievements.map((ach, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 mr-2 shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5 border-t border-border-main/50 pt-4">
                  {exp.tech.map((tag) => (
                    <span key={tag} className="text-xs font-mono bg-bg-main border border-border-main text-txt-main px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Freelance & Internships Grids */}
        <section className="mt-24 text-left scroll-reveal">
          <h2 className="text-2xl font-bold text-txt-main mb-8 flex items-center">
            <GraduationCap className="h-6 w-6 text-brand mr-2" />
            <span>Freelance Consulting Contracts</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {freelanceProjects.map((proj) => (
              <div key={proj.id} className="border border-border-main bg-bg-card rounded-xl p-6 shadow-premium hover:shadow-premium-hover transition-all duration-300">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-txt-main tracking-tight text-lg">{proj.title}</h3>
                    <span className="text-xs text-brand font-medium">{proj.client}</span>
                  </div>
                  <span className="text-[10px] font-mono bg-bg-main text-txt-muted px-2 py-1 rounded border border-border-main flex items-center">
                    <Calendar className="h-3 w-3 mr-1" /> {proj.duration}
                  </span>
                </div>
                <p className="text-xs text-txt-muted leading-relaxed mb-4">{proj.description}</p>
                <div className="border-t border-border-main/50 pt-3 mb-4">
                  <span className="text-[10px] font-bold text-txt-main uppercase tracking-widest block mb-1">Impact:</span>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium leading-relaxed">{proj.achievements}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono bg-bg-main border border-border-main text-txt-muted px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications Section */}
        <section className="mt-24 text-left scroll-reveal">
          <h2 className="text-2xl font-bold text-txt-main mb-8 flex items-center">
            <Award className="h-6 w-6 text-brand mr-2" />
            <span>Verified Professional Credentials</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div 
                key={index} 
                className="border border-border-main bg-bg-card rounded-xl p-5 shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <Award className="h-8 w-8 text-brand/80" />
                  <h3 className="font-bold text-txt-main tracking-tight text-sm leading-tight pt-1">{cert.name}</h3>
                  <p className="text-xs text-txt-muted font-medium">{cert.issuer}</p>
                </div>
                <div className="flex justify-between items-center border-t border-border-main/50 pt-4 mt-6">
                  <span className="text-[10px] text-txt-muted font-mono">{cert.date}</span>
                  <a 
                    href={cert.url} 
                    className="text-xs text-brand font-medium hover:underline flex items-center"
                  >
                    Verify Credential
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Experience;
