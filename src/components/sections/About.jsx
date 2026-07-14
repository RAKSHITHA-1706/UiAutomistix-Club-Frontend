import { motion } from 'framer-motion';
import { Target, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-section dark:bg-[#111827] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">About Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-text dark:text-[#F8FAFC] mb-6">
              Pioneering the future of digital product design.
            </h3>
            <p className="text-lg text-secondary dark:text-[#CBD5E1] mb-10 leading-relaxed">
              Sairam UiAutomistix Club is the premier community for students passionate about UI/UX design and frontend engineering. We bridge the gap between creative design and robust technical implementation.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white dark:bg-[#1E293B] shadow-sm flex items-center justify-center border border-border dark:border-[#334155]">
                  <Target className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-text dark:text-[#F8FAFC] mb-2">Our Mission</h4>
                  <p className="text-secondary dark:text-[#CBD5E1] leading-relaxed">
                    To empower students with industry-standard design principles and modern frontend frameworks, enabling them to build digital products that matter.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white dark:bg-[#1E293B] shadow-sm flex items-center justify-center border border-border dark:border-[#334155]">
                  <Lightbulb className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-text dark:text-[#F8FAFC] mb-2">Our Vision</h4>
                  <p className="text-secondary dark:text-[#CBD5E1] leading-relaxed">
                    To be the leading student-run technical organization that fosters innovation, creativity, and technical excellence in the field of user experience.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[500px] rounded-3xl bg-white dark:bg-[#1E293B] border border-border dark:border-[#334155] shadow-xl overflow-hidden hidden md:block"
          >
            {/* Soft decorative background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 dark:from-primary/5 via-white dark:via-[#1E293B] to-white dark:to-[#1E293B]" />
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-12">
              <div className="relative">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full h-48 bg-white dark:bg-[#0F172A] rounded-2xl shadow-lg border border-border dark:border-[#334155] p-6 relative z-10"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-section dark:bg-[#1E293B] rounded-full" />
                    <div>
                      <div className="h-4 w-24 bg-section dark:bg-[#1E293B] rounded mb-2" />
                      <div className="h-3 w-16 bg-section/60 dark:bg-[#1E293B]/60 rounded" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-section dark:bg-[#1E293B] rounded" />
                    <div className="h-2 w-3/4 bg-section dark:bg-[#1E293B] rounded" />
                    <div className="h-2 w-5/6 bg-section dark:bg-[#1E293B] rounded" />
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-16 -right-8 w-64 h-40 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 dark:border-[#334155]/50 p-6 z-20"
                >
                   <div className="grid grid-cols-2 gap-4">
                     <div className="h-20 bg-primary/10 rounded-xl" />
                     <div className="h-20 bg-accent/10 rounded-xl" />
                   </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -top-12 -left-8 w-48 h-48 bg-gradient-to-br from-primary to-accent rounded-full opacity-10 dark:opacity-20 blur-2xl z-0"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
