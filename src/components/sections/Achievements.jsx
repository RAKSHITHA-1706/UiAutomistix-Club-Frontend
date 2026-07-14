import { motion } from 'framer-motion';
import { achievements } from '../../data/dummyData';
import { CheckCircle2 } from 'lucide-react';

export default function Achievements() {
  return (
    <section className="py-24 bg-white dark:bg-[#0F172A]">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Milestones</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text dark:text-[#F8FAFC]">
            Our Journey &amp; Achievements
          </h3>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-border dark:bg-[#334155]" />

          {achievements.map((achievement, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center mb-12 md:mb-24 ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-[#1E293B] border-4 border-section dark:border-[#334155] flex items-center justify-center z-10 text-primary shadow-sm">
                  <CheckCircle2 size={20} className="fill-primary text-white dark:text-[#1E293B]" />
                </div>

                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                  <div className={`inline-block px-3 py-1 rounded-full bg-section dark:bg-[#1E293B] text-sm font-semibold text-primary mb-3 ${!isEven && 'md:ml-auto'}`}>
                    {achievement.date}
                  </div>
                  <h4 className="text-2xl font-bold text-text dark:text-[#F8FAFC] mb-3">{achievement.title}</h4>
                  <p className="text-secondary dark:text-[#CBD5E1] leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
