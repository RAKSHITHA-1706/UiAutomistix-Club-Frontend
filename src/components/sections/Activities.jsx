import { motion } from 'framer-motion';
import { Layers, Zap, BookOpen, Code, Building2, Trophy } from 'lucide-react';
import { activities } from '../../data/dummyData';

const iconMap = {
  Figma: Layers,
  Zap,
  BookOpen,
  Code,
  Building2,
  Trophy
};

export default function Activities() {
  return (
    <section id="activities" className="py-24 bg-section dark:bg-[#111827] border-t border-border dark:border-[#334155]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Activities</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text dark:text-[#F8FAFC] mb-4">
            What we do best.
          </h3>
          <p className="text-secondary dark:text-[#CBD5E1]">
            From hands-on workshops to industry tours, we provide a wide range of activities to help you grow your skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity, index) => {
            const Icon = iconMap[activity.iconName] || Code;
            return (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-[#1E293B] p-8 rounded-3xl border border-border dark:border-[#334155] hover:shadow-xl transition-shadow group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-150 duration-500 pointer-events-none text-text dark:text-white">
                  <Icon size={120} />
                </div>
                
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon size={28} />
                </div>
                
                <h4 className="text-xl font-bold text-text dark:text-[#F8FAFC] mb-3">{activity.title}</h4>
                <p className="text-secondary dark:text-[#CBD5E1] leading-relaxed relative z-10">
                  {activity.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
