import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { featuredEvent, previousEvents } from '../../data/dummyData';

export default function Events() {
  return (
    <section id="events" className="py-24 bg-section dark:bg-[#111827]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Events &amp; Workshops</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text dark:text-[#F8FAFC]">
            Learn, build, and connect.
          </h3>
        </div>

        {/* Featured Event */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-[#1E293B] rounded-3xl overflow-hidden shadow-xl dark:shadow-black/20 border border-border dark:border-[#334155] mb-20"
        >
          <div className="grid lg:grid-cols-2">
            <div className="h-64 lg:h-auto relative overflow-hidden">
              <img 
                src={featuredEvent.image} 
                alt={featuredEvent.title}
                className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold text-primary">
                Upcoming Event
              </div>
            </div>
            
            <div className="p-10 lg:p-12 flex flex-col justify-center">
              <h4 className="text-3xl font-bold text-text dark:text-[#F8FAFC] mb-4">{featuredEvent.title}</h4>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-6 text-secondary dark:text-[#CBD5E1] font-medium">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-primary" />
                  <span>{featuredEvent.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-primary" />
                  <span>{featuredEvent.venue}</span>
                </div>
              </div>
              
              <p className="text-secondary dark:text-[#CBD5E1] text-lg mb-8 leading-relaxed">
                {featuredEvent.description}
              </p>
              
              <button className="self-start px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 transition-all hover:shadow-lg flex items-center gap-2 group">
                Register Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Previous Events */}
        <div>
          <h4 className="text-2xl font-bold text-text dark:text-[#F8FAFC] mb-8">Previous Events</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {previousEvents.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative h-48 rounded-2xl overflow-hidden mb-4 border border-border dark:border-[#334155] shadow-soft dark:shadow-none">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                </div>
                <h5 className="text-lg font-bold text-text dark:text-[#F8FAFC] mb-1 group-hover:text-primary transition-colors">{event.title}</h5>
                <p className="text-secondary dark:text-[#CBD5E1] text-sm flex items-center gap-2">
                  <Calendar size={14} />
                  {event.date}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
