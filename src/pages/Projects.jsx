import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Filter, TrendingUp, BarChart2, Briefcase, Activity } from 'lucide-react';

const Projects = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filterOptions = ['All', 'Python', 'SQL', 'Power BI', 'Excel', 'Tableau'];

  const projectsData = [
    {
      id: 1,
      title: 'Advanced SQL Sales Analytics: RFM & Cohort Analysis',
      category: 'SQL',
      description: 'Advanced SQL-based analytics on transactional sales data using a star schema data warehouse model to perform RFM segmentation and cohort analysis.',
      tech: ['SQL', 'PostgreSQL', 'Data Warehousing', 'RFM Analysis', 'Window Functions'],
      insights: [
        'Designed a star schema data model with fact_sales, dim_customers, and dim_products.',
        'Created optimized analytical views (report_products and report_customers) for product KPIs and customer segmentation.',
        'Implemented time-series queries, running totals, and moving averages to analyze month-over-month growth.'
      ],
      github: 'https://github.com/thebytebard-build/Data-Analysis-Project/tree/main/Advanced%20SQL%20Sales%20Analytics%3A%20RFM%20%26%20Cohort%20Analysis',
      live: null,
      visual: (
        <div className="w-full h-40 bg-zinc-950/60 flex flex-col justify-between p-4 relative overflow-hidden rounded-t-xl border-b border-border-main/50">
          <div className="absolute inset-0 grid-bg opacity-10" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-semibold">STAR SCHEMA WAREHOUSE</span>
            <span className="text-[9px] font-mono text-txt-muted">POSTGRESQL</span>
          </div>
          <div className="font-mono text-[9px] text-zinc-400 bg-zinc-900/80 p-2 rounded border border-zinc-800 text-left overflow-x-hidden">
            <span className="text-pink-400">CREATE VIEW</span> report_customers <span className="text-pink-400">AS</span> <br/>
            <span className="text-pink-400">SELECT</span> customer_id, <span className="text-sky-400">SUM</span>(sales_amount) <span className="text-pink-400">FROM</span> fact_sales;
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: 'Hospital Emergency Room (ER) Operations',
      category: 'Excel',
      description: 'An operational performance analysis dashboard built to help hospital administrators monitor patient flow, wait times, and emergency room service quality.',
      tech: ['Excel', 'Power Query', 'Pivot Tables', 'Dashboarding', 'Data Cleaning'],
      insights: [
        'Imported and transformed raw hospital records using Power Query to clean and structure patient logs.',
        'Constructed an interactive executive dashboard displaying patient satisfaction, demographics, and peak arrival hours.',
        'Provided actionable data points helping staff optimize nurse schedules during identified peak rush times.'
      ],
      github: 'https://github.com/thebytebard-build/Data-Analysis-Project/tree/main/Hospital-ER-Analysis-Dashboard',
      live: null,
      visual: (
        <div className="w-full h-40 bg-teal-950/20 flex flex-col justify-between p-4 relative overflow-hidden rounded-t-xl border-b border-border-main/50">
          <div className="absolute inset-0 grid-bg opacity-10" />
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-2">
              <Activity className="h-4 w-4 text-teal-500 animate-pulse" />
              <span className="text-[10px] font-mono text-teal-500 uppercase tracking-widest font-semibold">PATIENT FLOW ANALYSIS</span>
            </div>
            <span className="text-[10px] font-mono bg-teal-500/10 text-teal-600 border border-teal-500/20 px-2 py-0.5 rounded">ER METRICS</span>
          </div>
          <div className="w-full h-20 grid grid-cols-2 gap-4 items-center">
            <div className="bg-teal-500/5 border border-teal-500/10 p-2 rounded text-center">
              <span className="text-[8px] text-txt-muted block uppercase">Avg Wait Time</span>
              <span className="text-sm font-bold text-teal-600">32 Mins</span>
            </div>
            <div className="bg-teal-500/5 border border-teal-500/10 p-2 rounded text-center">
              <span className="text-[8px] text-txt-muted block uppercase">Patient Volume</span>
              <span className="text-sm font-bold text-teal-600">850 / Week</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: 'Pizza Sales Performance Analysis',
      category: 'Power BI',
      description: 'An interactive business intelligence reporting suite evaluating restaurant transaction trends, sales volumes, and product categories.',
      tech: ['Power BI', 'SQL Server', 'DAX', 'Power Query', 'Data Visualization'],
      insights: [
        'Queried and extracted key metrics like total sales, category-wise revenue, and order trends using SQL Server.',
        'Built a clean Power BI data model using custom DAX measures for Average Order Value and Total Pizzas Sold (~38K).',
        'Visualized top and bottom performing product categories to assist with inventory planning.'
      ],
      github: 'https://github.com/thebytebard-build/Data-Analysis-Project/tree/main/Pizza-Sales-Analysis',
      live: null,
      visual: (
        <div className="w-full h-40 bg-slate-900/50 flex flex-col justify-end p-4 relative overflow-hidden rounded-t-xl border-b border-border-main/50">
          <div className="absolute inset-0 grid-bg opacity-10" />
          <div className="absolute top-4 left-4 flex items-center space-x-2">
            <BarChart2 className="h-4 w-4 text-sky-400" />
            <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest font-semibold">POWER BI / DAX</span>
          </div>
          <div className="flex items-end space-x-2 h-16 w-full pt-4">
            <div className="bg-sky-500/80 w-full h-[55%] rounded-t-sm" />
            <div className="bg-sky-500/80 w-full h-[75%] rounded-t-sm" />
            <div className="bg-sky-500/80 w-full h-[65%] rounded-t-sm" />
            <div className="bg-sky-500/80 w-full h-[95%] rounded-t-sm" />
            <div className="bg-sky-500/80 w-full h-[80%] rounded-t-sm" />
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: 'Swiggy Delivery Sales & Order Insights',
      category: 'Excel',
      description: 'An interactive Excel analytical dashboard examining Swiggy order records to pinpoint geographical and temporal ordering patterns.',
      tech: ['Excel', 'Pivot Tables', 'Interactive Slicers', 'Data Modeling', 'Data Visualization'],
      insights: [
        'Consolidated multi-city restaurant orders using advanced Excel functions and conditional formulas.',
        'Engineered an interactive Excel dashboard with nested slicers to segment transactions by food category and city.',
        'Discovered hourly ordering spikes and weekly peak days, assisting in promotion planning.'
      ],
      github: 'https://github.com/thebytebard-build/Data-Analysis-Project/tree/main/Swiggy-Sales-Analysis',
      live: null,
      visual: (
        <div className="w-full h-40 bg-emerald-950/30 flex flex-col justify-between p-4 relative overflow-hidden rounded-t-xl border-b border-border-main/50">
          <div className="absolute inset-0 grid-bg opacity-10" />
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest font-semibold">SWIGGY REPORT</span>
          </div>
          <div className="w-full h-20 grid grid-cols-3 gap-2 items-center">
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-2 rounded text-center">
              <span className="text-[8px] text-txt-muted block uppercase">Total Revenue</span>
              <span className="text-[11px] font-bold text-emerald-500">₹4.2M</span>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-2 rounded text-center">
              <span className="text-[8px] text-txt-muted block uppercase">Total Orders</span>
              <span className="text-[11px] font-bold text-emerald-500">22.4K</span>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-2 rounded text-center">
              <span className="text-[8px] text-txt-muted block uppercase">Top City</span>
              <span className="text-[11px] font-bold text-emerald-500">Delhi</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: 'Customer Churn Prediction Model',
      category: 'Python',
      description: 'Predictive analytics pipeline executing Exploratory Data Analysis and training a machine learning classifier to identify subscriber segments at risk of leaving.',
      tech: ['Python', 'Pandas', 'Scikit-Learn', 'Seaborn', 'Jupyter'],
      insights: [
        'Achieved 89% precision score predicting contract churn using Random Forest.',
        'Uncovered that month-to-month contracts and paperless billing were the highest drivers of churn.',
        'Created a reproducible Python pipeline for cleaning and segmenting customer profiles.'
      ],
      github: 'https://github.com/thebytebard-build/Data-Analysis-Project',
      live: null,
      visual: (
        <div className="w-full h-40 bg-zinc-950/60 flex flex-col justify-between p-4 relative overflow-hidden rounded-t-xl border-b border-border-main/50">
          <div className="absolute inset-0 grid-bg opacity-10" />
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-emerald-400" />
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-semibold">PYTHON MODEL</span>
            </div>
            <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">89% ACC</span>
          </div>
          <div className="w-full h-16 flex items-center justify-center">
            <svg viewBox="0 0 100 40" className="w-3/4 h-full">
              <path d="M0,35 Q20,30 40,20 T80,10 T100,2" fill="none" stroke="#10B981" strokeWidth="2" />
              <circle cx="40" cy="20" r="3" fill="#10B981" />
              <circle cx="80" cy="10" r="3" fill="#10B981" />
            </svg>
          </div>
        </div>
      )
    },
    {
      id: 6,
      title: 'HR Employee Retention Dashboard',
      category: 'Power BI',
      description: 'An executive dashboard exploring department-wise employee lifecycle, performance metrics, and voluntary turnover patterns.',
      tech: ['Power BI', 'DAX', 'Data Modelling', 'HR Analytics'],
      insights: [
        'Consolidated data across 1,200+ employees to evaluate employee satisfaction vs. salary ratios.',
        'Created high-impact cross-filtering cards showing tenure progression vs. performance ratings.',
        'Reduced visual clutter, allowing executives to identify departments with higher attrition in 3 clicks.'
      ],
      github: 'https://github.com/thebytebard-build/Data-Analysis-Project',
      live: null,
      visual: (
        <div className="w-full h-40 bg-slate-900/50 flex flex-col justify-between p-4 relative overflow-hidden rounded-t-xl border-b border-border-main/50">
          <div className="absolute inset-0 grid-bg opacity-10" />
          <div className="absolute top-4 left-4 flex items-center space-x-2">
            <Briefcase className="h-4 w-4 text-indigo-400" />
            <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest font-semibold">POWER BI / HR</span>
          </div>
          <div className="flex space-x-4 mt-8 justify-center">
            <div className="w-12 h-12 rounded-full border-2 border-indigo-400 flex items-center justify-center text-[10px] font-mono text-indigo-400 font-bold">15%</div>
            <div className="w-12 h-12 rounded-full border-2 border-slate-700 flex items-center justify-center text-[10px] font-mono text-txt-muted">1.2K</div>
          </div>
        </div>
      )
    }
  ];

  const filteredProjects = selectedFilter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category.toLowerCase().includes(selectedFilter.toLowerCase()) || p.tech.some(t => t.toLowerCase() === selectedFilter.toLowerCase()));

  return (
    <div className="pt-24 md:pt-32 pb-16 min-h-screen">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Page Title */}
        <div className="text-left mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-txt-main">Projects Portfolio</h1>
          <p className="text-base text-txt-muted mt-2 max-w-xl">
            A curated showcase of business intelligence dashboards, database structures, and predictive models solving real corporate problems.
          </p>
          <div className="h-1 w-12 bg-brand mt-4 rounded" />
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-border-main/50 pb-6">
          <div className="flex items-center text-txt-muted text-xs font-semibold uppercase tracking-wider mr-2">
            <Filter className="h-3.5 w-3.5 mr-1" />
            <span>Filter By:</span>
          </div>
          {filterOptions.map((option) => (
            <button
              key={option}
              onClick={() => setSelectedFilter(option)}
              className={`text-xs px-4 py-2 rounded-full border transition-all ${
                selectedFilter === option
                  ? 'bg-brand border-brand text-bg-main font-semibold'
                  : 'bg-bg-card border-border-main text-txt-muted hover:border-brand/40 hover:text-txt-main'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="border border-border-main bg-bg-card rounded-xl shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col group"
              >
                {/* Embedded Mini-Viz */}
                {project.visual}

                {/* Card Details */}
                <div className="p-6 flex flex-col flex-grow text-left space-y-4">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-brand/70 bg-glow border border-brand/15 px-2 py-0.5 rounded w-fit">
                    {project.category}
                  </span>

                  <h3 className="text-lg font-bold text-txt-main tracking-tight group-hover:text-brand transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs text-txt-muted leading-relaxed">
                    {project.description}
                  </p>

                  {/* Bulleted business insights */}
                  <div className="space-y-2 border-t border-border-main/50 pt-4 flex-grow">
                    <span className="text-[10px] font-bold text-txt-main uppercase tracking-widest block mb-2">Key Value & Insights:</span>
                    <ul className="list-disc list-inside text-[11px] text-txt-muted space-y-1.5 leading-normal">
                      {project.insights.map((insight, idx) => (
                        <li key={idx} className="indent-[-10px] pl-[10px]">{insight}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.map((tag) => (
                      <span key={tag} className="text-[9px] font-mono bg-bg-main border border-border-main text-txt-muted px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex justify-between items-center border-t border-border-main/50 pt-4 mt-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs text-txt-muted hover:text-brand transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      <span>Repository</span>
                    </a>

                    {project.live && (
                      <a
                        href={project.live}
                        className="inline-flex items-center space-x-1.5 text-xs text-brand font-medium hover:underline"
                      >
                        <span>Interactive Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-txt-muted">
            No projects found in this category.
          </div>
        )}

      </div>
    </div>
  );
};

export default Projects;
