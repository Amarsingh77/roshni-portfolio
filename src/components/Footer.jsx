import { NavLink } from 'react-router-dom';
import { Linkedin, Github, Mail, Database } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/roshnirathor', // Placeholder
      icon: <Linkedin className="h-4 w-4" />,
    },
    {
      name: 'GitHub',
      url: 'https://github.com/roshnirathor', // Placeholder
      icon: <Github className="h-4 w-4" />,
    },
    {
      name: 'Kaggle',
      url: 'https://kaggle.com/roshnirathor', // Placeholder
      icon: (
        // Custom simple vector representation of Kaggle 'K'
        <span className="font-bold text-xs tracking-tighter">K</span>
      ),
    },
    {
      name: 'Email',
      url: 'mailto:roshnirathor@gmail.com', // Placeholder
      icon: <Mail className="h-4 w-4" />,
    },
  ];

  return (
    <footer className="border-t border-border-main bg-bg-card py-12">
      <div className="mx-auto max-w-7xl px-6 md:px-12 flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
        
        {/* Brand */}
        <div className="flex items-center space-x-2 text-txt-main font-semibold tracking-tight">
          <Database className="h-4 w-4 text-brand" />
          <span>Roshni Rathor</span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6">
          <NavLink to="/" className="text-xs text-txt-muted hover:text-brand transition-colors">Home</NavLink>
          <NavLink to="/projects" className="text-xs text-txt-muted hover:text-brand transition-colors">Projects</NavLink>
          <NavLink to="/experience" className="text-xs text-txt-muted hover:text-brand transition-colors">Experience</NavLink>
          <NavLink to="/contact" className="text-xs text-txt-muted hover:text-brand transition-colors">Contact</NavLink>
        </div>

        {/* Socials */}
        <div className="flex space-x-4">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border-main text-txt-muted hover:border-brand hover:text-brand transition-all"
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Small Attribution & Copyright */}
      <div className="mx-auto max-w-7xl px-6 md:px-12 mt-8 border-t border-border-main/50 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-txt-muted">
        <div>
          &copy; {currentYear} Roshni Rathor. All rights reserved.
        </div>
        <div className="mt-2 sm:mt-0 font-medium">
          Designed & Developed by <span className="text-txt-main">Amarpreet Singh</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
