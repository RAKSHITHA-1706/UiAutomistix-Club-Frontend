import { useState, useEffect } from 'react';
import { Menu, X, Command, Sun, Moon } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useTheme } from '../../context/ThemeContext';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Team', href: '#team' },
  { name: 'Activities', href: '#activities' },
  { name: 'Events', href: '#events' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navLinks.map(link => link.href.substring(1));
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 100) {
          current = section;
        }
      }
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-md shadow-sm dark:shadow-black/20 py-4 border-b border-transparent dark:border-[#334155]'
          : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="p-2 bg-primary text-white rounded-xl group-hover:scale-105 transition-transform">
              <Command size={24} />
            </div>
            <span className={cn(
              "font-bold text-xl tracking-tight transition-colors",
              isScrolled
                ? "text-text dark:text-[#F8FAFC]"
                : "text-text dark:text-[#F8FAFC]"
            )}>
              UiAutomistix
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all hover:after:w-full',
                  activeSection === link.href.substring(1)
                    ? 'text-primary after:w-full'
                    : 'text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary',
                )}
              >
                {link.name}
              </a>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary hover:bg-section dark:hover:bg-[#1E293B] transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <a
              href="#join"
              className="px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-full hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/30"
            >
              Join Us
            </a>
          </div>

          {/* Mobile Right: theme toggle + hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full text-secondary dark:text-[#CBD5E1] hover:text-primary hover:bg-section dark:hover:bg-[#1E293B] transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-text dark:text-[#F8FAFC] transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-[#111827] shadow-xl dark:shadow-black/30 border-t border-border dark:border-[#334155] py-4 px-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'text-base font-medium py-2',
                  activeSection === link.href.substring(1)
                    ? 'text-primary'
                    : 'text-text dark:text-[#F8FAFC]'
                )}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#join"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 text-center w-full py-3 bg-primary text-white font-medium rounded-lg"
            >
              Join Us
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
