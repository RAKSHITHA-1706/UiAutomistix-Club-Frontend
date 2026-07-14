import { motion } from 'framer-motion';
import { Users, Calendar, Award, BookOpen } from 'lucide-react';

const stats = [
  { label: 'Members', value: '500+', icon: Users, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
  { label: 'Technical Events', value: '40+', icon: Calendar, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
  { label: 'Workshops', value: '25+', icon: BookOpen, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
  { label: 'Industry Collabs', value: '15+', icon: Award, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' },
  { label: 'Student Participants', value: '1000+', icon: Users, color: 'text-pink-500', bg: 'bg-pink-100 dark:bg-pink-900/30' },
];

export default function Highlights() {
  return (
    <section className="py-20 bg-white dark:bg-[#0F172A] border-y border-border dark:border-[#334155]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-section dark:bg-[#1E293B] hover:bg-section/80 dark:hover:bg-[#1E293B]/80 transition-colors cursor-default group border border-transparent dark:border-[#334155]"
              >
                <div className={`p-4 rounded-xl ${stat.bg} ${stat.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-3xl font-bold text-text dark:text-[#F8FAFC] mb-2 tracking-tight">{stat.value}</h3>
                <p className="text-sm font-medium text-secondary dark:text-[#CBD5E1]">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
