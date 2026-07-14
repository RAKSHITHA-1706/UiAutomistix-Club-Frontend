import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      e.target.reset();
      alert('Message sent successfully!');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-section dark:bg-[#111827] border-t border-border dark:border-[#334155]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Get in Touch</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text dark:text-[#F8FAFC]">
            We'd love to hear from you
          </h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Left - Contact Info & Map */}
          <div>
            <div className="grid sm:grid-cols-2 gap-8 mb-10">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white dark:bg-[#1E293B] rounded-xl shadow-sm flex items-center justify-center shrink-0 text-primary border border-border dark:border-[#334155]">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-text dark:text-[#F8FAFC] mb-1">Email Us</h4>
                  <a href="mailto:hello@uiautomistix.com" className="text-secondary dark:text-[#CBD5E1] hover:text-primary dark:hover:text-primary transition-colors text-sm">hello@uiautomistix.com</a>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white dark:bg-[#1E293B] rounded-xl shadow-sm flex items-center justify-center shrink-0 text-primary border border-border dark:border-[#334155]">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-text dark:text-[#F8FAFC] mb-1">Call Us</h4>
                  <p className="text-secondary dark:text-[#CBD5E1] text-sm">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex gap-4 sm:col-span-2">
                <div className="w-12 h-12 bg-white dark:bg-[#1E293B] rounded-xl shadow-sm flex items-center justify-center shrink-0 text-primary border border-border dark:border-[#334155]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-text dark:text-[#F8FAFC] mb-1">Visit Us</h4>
                  <p className="text-secondary dark:text-[#CBD5E1] text-sm leading-relaxed">
                    Sri Sairam Engineering College,<br />
                    Sai Leo Nagar, West Tambaram,<br />
                    Chennai - 600044, Tamil Nadu, India.
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-gray-200 dark:bg-gray-800 rounded-2xl overflow-hidden relative border border-border dark:border-[#334155]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.7509172283995!2d80.05739811482143!3d12.95159029087134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f596c7fb72c9%3A0x8e7a30529f9ef227!2sSri%20Sairam%20Engineering%20College!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps"
                className="absolute inset-0 grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              ></iframe>
            </div>
          </div>

          {/* Right - Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-[#1E293B] p-8 md:p-10 rounded-3xl shadow-soft dark:shadow-none border border-border dark:border-[#334155]"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-text dark:text-[#F8FAFC] mb-2">Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border dark:border-[#334155] bg-section dark:bg-[#0F172A] text-text dark:text-[#F8FAFC] focus:bg-white dark:focus:bg-[#1E293B] focus:border-primary focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-text dark:text-[#F8FAFC] mb-2">Email</label>
                  <input
                    type="email"
                    id="contact-email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border dark:border-[#334155] bg-section dark:bg-[#0F172A] text-text dark:text-[#F8FAFC] focus:bg-white dark:focus:bg-[#1E293B] focus:border-primary focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    placeholder="Your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-text dark:text-[#F8FAFC] mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-border dark:border-[#334155] bg-section dark:bg-[#0F172A] text-text dark:text-[#F8FAFC] focus:bg-white dark:focus:bg-[#1E293B] focus:border-primary focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-text dark:text-[#F8FAFC] mb-2">Message</label>
                <textarea
                  id="contact-message"
                  required
                  rows="5"
                  className="w-full px-4 py-3 rounded-xl border border-border dark:border-[#334155] bg-section dark:bg-[#0F172A] text-text dark:text-[#F8FAFC] focus:bg-white dark:focus:bg-[#1E293B] focus:border-primary focus:ring-2 focus:ring-primary focus:outline-none transition-all resize-none"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-text dark:bg-primary text-white font-medium rounded-xl hover:bg-black dark:hover:bg-primary/90 transition-colors disabled:opacity-70 flex justify-center items-center gap-2 shadow-lg dark:shadow-primary/25"
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
