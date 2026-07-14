import { Command, GitBranch, MessageCircle, Briefcase, Camera, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0F172A] border-t border-border dark:border-[#334155] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-primary text-white rounded-xl">
                <Command size={24} />
              </div>
              <span className="font-bold text-xl text-text dark:text-[#F8FAFC]">UiAutomistix</span>
            </a>
            <p className="text-secondary dark:text-[#CBD5E1] mb-6 leading-relaxed">
              Empowering students to design, develop, and innovate. The premier technical club of Sairam Institutions.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Twitter" className="p-2 bg-section dark:bg-[#1E293B] rounded-full text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="#" aria-label="GitHub" className="p-2 bg-section dark:bg-[#1E293B] rounded-full text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors">
                <GitBranch size={20} />
              </a>
              <a href="#" aria-label="LinkedIn" className="p-2 bg-section dark:bg-[#1E293B] rounded-full text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors">
                <Briefcase size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="p-2 bg-section dark:bg-[#1E293B] rounded-full text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors">
                <Camera size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-text dark:text-[#F8FAFC] mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#about" className="text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#team" className="text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary transition-colors">Our Team</a></li>
              <li><a href="#events" className="text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary transition-colors">Events</a></li>
              <li><a href="#activities" className="text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary transition-colors">Activities</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-text dark:text-[#F8FAFC] mb-6">Resources</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary transition-colors">Guidelines</a></li>
              <li><a href="#" className="text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary transition-colors">Design Resources</a></li>
              <li><a href="#" className="text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary transition-colors">Code of Conduct</a></li>
              <li><a href="#join" className="text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary transition-colors">Membership</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-text dark:text-[#F8FAFC] mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-secondary dark:text-[#CBD5E1]">
                <MapPin size={20} className="shrink-0 mt-0.5 text-primary" />
                <span>Sri Sairam Engineering College, West Tambaram, Chennai</span>
              </li>
              <li className="flex items-center gap-3 text-secondary dark:text-[#CBD5E1]">
                <Mail size={20} className="shrink-0 text-primary" />
                <a href="mailto:hello@uiautomistix.com" className="hover:text-primary dark:hover:text-primary transition-colors">hello@uiautomistix.com</a>
              </li>
              <li className="flex items-center gap-3 text-secondary dark:text-[#CBD5E1]">
                <Phone size={20} className="shrink-0 text-primary" />
                <span>+91 98765 43210</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border dark:border-[#334155] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-secondary dark:text-[#CBD5E1] text-sm">
            © {new Date().getFullYear()} Sairam UiAutomistix Club. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-secondary dark:text-[#CBD5E1] hover:text-text dark:hover:text-[#F8FAFC] transition-colors">Privacy Policy</a>
            <a href="#" className="text-secondary dark:text-[#CBD5E1] hover:text-text dark:hover:text-[#F8FAFC] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
