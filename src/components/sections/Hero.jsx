import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white dark:bg-[#0F172A]">

      {/* Abstract Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary/5 dark:bg-primary/10 blur-[120px]" />
        <div className="absolute top-[40%] -left-[10%] w-[50%] h-[50%] rounded-full bg-accent/5 dark:bg-accent/10 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left Content */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-section dark:bg-[#1E293B] border border-border dark:border-[#334155] mb-8"
            >
              <Sparkles size={16} className="text-primary" />
              <span className="text-sm font-medium text-text dark:text-[#F8FAFC]">Welcome to the future of design &amp; tech</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-bold tracking-tight text-text dark:text-[#F8FAFC] mb-6 leading-[1.1]"
            >
              Sairam <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                UiAutomistix
              </span> Club
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg lg:text-xl text-secondary dark:text-[#CBD5E1] mb-10 leading-relaxed max-w-xl"
            >
              We are a community of passionate developers and designers crafting the next generation of digital experiences. Join us to build, learn, and innovate.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#events"
                className="px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/30 flex items-center gap-2 group"
              >
                Explore Events
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#join"
                className="px-8 py-4 bg-white dark:bg-[#1E293B] text-text dark:text-[#F8FAFC] border border-border dark:border-[#334155] rounded-full font-medium hover:bg-section dark:hover:bg-[#334155] transition-colors flex items-center gap-2"
              >
                Join Club
              </a>
            </motion.div>
          </div>

          {/* Right Content - Abstract Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative h-[400px] lg:h-[600px] w-full hidden md:block"
          >
            {/* Geometric Shapes */}
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[10%] right-[10%] w-64 h-64 bg-gradient-to-br from-primary to-blue-400 rounded-3xl opacity-20 blur-2xl"
            />
            <motion.div
              animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[20%] left-[10%] w-72 h-72 bg-gradient-to-tr from-accent to-blue-300 rounded-full opacity-20 blur-2xl"
            />

            {/* Glassmorphism Cards */}
            <div className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[80%] h-[70%] z-10">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute top-0 right-0 w-64 h-48 bg-white/40 dark:bg-[#1E293B]/60 backdrop-blur-xl border border-white/40 dark:border-[#334155]/60 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] p-6"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl mb-4 flex items-center justify-center">
                  <div className="w-6 h-6 bg-primary rounded-md" />
                </div>
                <div className="h-4 w-32 bg-secondary/20 dark:bg-[#334155] rounded mb-2" />
                <div className="h-3 w-48 bg-secondary/10 dark:bg-[#334155]/60 rounded" />
              </motion.div>

              <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute bottom-0 left-0 w-72 h-56 bg-white/50 dark:bg-[#1E293B]/70 backdrop-blur-xl border border-white/50 dark:border-[#334155]/60 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] p-6"
              >
                <div className="flex gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="space-y-3">
                  <div className="h-2 w-full bg-primary/20 rounded" />
                  <div className="h-2 w-[80%] bg-primary/20 rounded" />
                  <div className="h-2 w-[90%] bg-primary/20 rounded" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
