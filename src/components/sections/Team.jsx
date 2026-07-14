import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { facultyCoordinators, studentMembers } from '../../data/dummyData';

const Card = ({ person, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="group bg-white dark:bg-[#1E293B] rounded-2xl p-6 border border-border dark:border-[#334155] shadow-soft dark:shadow-none hover:shadow-xl dark:hover:shadow-black/30 transition-all hover:-translate-y-1 flex flex-col items-center text-center"
  >
    <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-section dark:border-[#0F172A] group-hover:border-primary/20 transition-colors">
      <img 
        src={person.photo} 
        alt={person.name} 
        className="w-full h-full object-cover"
      />
    </div>
    <h4 className="text-lg font-bold text-text dark:text-[#F8FAFC] mb-1">{person.name}</h4>
    
    {person.department && person.year ? (
      <p className="text-sm font-medium text-primary mb-3">
        {person.year} • {person.department}
      </p>
    ) : null}

    <a 
      href={`mailto:${person.email}`}
      className="mt-auto flex items-center gap-2 text-sm text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary transition-colors bg-section dark:bg-[#0F172A] px-4 py-2 rounded-full w-full justify-center group-hover:bg-primary/5"
    >
      <Mail size={14} />
      <span className="truncate">{person.email}</span>
    </a>
  </motion.div>
);

export default function Team() {
  return (
    <section id="team" className="py-24 bg-white dark:bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Our Team</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text dark:text-[#F8FAFC]">
            Meet the minds behind the magic.
          </h3>
        </div>

        {/* SCOPE Members */}
        <div className="mb-20">
          <h4 className="text-2xl font-bold text-text dark:text-[#F8FAFC] mb-8 border-b border-border dark:border-[#334155] pb-4">
            SCOPE Members
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {facultyCoordinators.map((faculty, index) => (
              <Card key={faculty.name} person={faculty} index={index} />
            ))}
          </div>
        </div>

        {/* MAGIC Members */}
        <div>
          <h4 className="text-2xl font-bold text-text dark:text-[#F8FAFC] mb-8 border-b border-border dark:border-[#334155] pb-4">
            MAGIC Members
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {studentMembers.map((student, index) => (
              <Card key={student.name} person={student} index={index} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
