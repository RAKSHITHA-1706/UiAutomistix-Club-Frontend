import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Rocket, Code2, Users } from 'lucide-react';

export default function JoinUs() {
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    year: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.department) newErrors.department = 'Department is required';
    if (!formData.year) newErrors.year = 'Year is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\\S+@\\S+\\.\\S+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\\d{10}$/.test(formData.phone.replace(/\\D/g, ''))) {
      newErrors.phone = 'Invalid phone number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({ name: '', department: '', year: '', email: '', phone: '', message: '' });
        
        // Reset success message after 5 seconds
        setTimeout(() => setIsSuccess(false), 5000);
      }, 1500);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="join" className="py-24 bg-white dark:bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          
          {/* Left - Info */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Membership</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-text dark:text-[#F8FAFC] mb-6">
              Join the Design Revolution
            </h3>
            <p className="text-secondary dark:text-[#CBD5E1] text-lg mb-10 leading-relaxed">
              Become a part of the most active technical club on campus. We're looking for passionate individuals who want to create, learn, and lead.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 p-4 rounded-2xl bg-section/50 dark:bg-[#1E293B]/50 border border-border dark:border-[#334155]">
                <Rocket className="text-primary shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-text dark:text-[#F8FAFC] mb-1">Exclusive Access</h4>
                  <p className="text-secondary dark:text-[#CBD5E1] text-sm">Get early access to all our workshops, bootcamps, and hackathons.</p>
                </div>
              </div>
              
              <div className="flex gap-4 p-4 rounded-2xl bg-section/50 dark:bg-[#1E293B]/50 border border-border dark:border-[#334155]">
                <Code2 className="text-primary shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-text dark:text-[#F8FAFC] mb-1">Real-world Projects</h4>
                  <p className="text-secondary dark:text-[#CBD5E1] text-sm">Work on live projects and build a portfolio that stands out to recruiters.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-section/50 dark:bg-[#1E293B]/50 border border-border dark:border-[#334155]">
                <Users className="text-primary shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-text dark:text-[#F8FAFC] mb-1">Mentorship</h4>
                  <p className="text-secondary dark:text-[#CBD5E1] text-sm">Learn directly from seniors and industry professionals.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="lg:col-span-3">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-[#1E293B] p-8 md:p-10 rounded-3xl shadow-xl border border-border dark:border-[#334155] relative overflow-hidden"
            >
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 z-10 bg-white dark:bg-[#1E293B] flex flex-col items-center justify-center text-center p-8"
                >
                  <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-500 mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h4 className="text-2xl font-bold text-text dark:text-[#F8FAFC] mb-2">Application Submitted!</h4>
                  <p className="text-secondary dark:text-[#CBD5E1] mb-6">
                    Thank you for your interest in joining UiAutomistix. We will review your application and get back to you soon.
                  </p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="px-6 py-2 bg-section dark:bg-[#0F172A] text-text dark:text-[#F8FAFC] font-medium rounded-full hover:bg-border dark:hover:bg-[#334155] transition-colors border border-transparent dark:border-[#334155]"
                  >
                    Submit Another
                  </button>
                </motion.div>
              ) : null}

              <h4 className="text-2xl font-bold text-text dark:text-[#F8FAFC] mb-8">Registration Form</h4>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text dark:text-[#F8FAFC] mb-2">Full Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-border dark:border-[#334155] focus:border-primary focus:ring-primary'} bg-section dark:bg-[#0F172A] text-text dark:text-[#F8FAFC] focus:bg-white dark:focus:bg-[#1E293B] focus:ring-2 focus:outline-none transition-all`}
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text dark:text-[#F8FAFC] mb-2">Email Address <span className="text-red-500">*</span></label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-border dark:border-[#334155] focus:border-primary focus:ring-primary'} bg-section dark:bg-[#0F172A] text-text dark:text-[#F8FAFC] focus:bg-white dark:focus:bg-[#1E293B] focus:ring-2 focus:outline-none transition-all`}
                      placeholder="john@sairam.edu.in"
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Department */}
                  <div>
                    <label htmlFor="department" className="block text-sm font-medium text-text dark:text-[#F8FAFC] mb-2">Department <span className="text-red-500">*</span></label>
                    <select
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.department ? 'border-red-500 focus:ring-red-500' : 'border-border dark:border-[#334155] focus:border-primary focus:ring-primary'} bg-section dark:bg-[#0F172A] text-text dark:text-[#F8FAFC] focus:bg-white dark:focus:bg-[#1E293B] focus:ring-2 focus:outline-none transition-all appearance-none`}
                    >
                      <option value="">Select Department</option>
                      <option value="CSE">CSE</option>
                      <option value="IT">IT</option>
                      <option value="ECE">ECE</option>
                      <option value="EEE">EEE</option>
                      <option value="AIML">AI &amp; ML</option>
                      <option value="AIDS">AI &amp; DS</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.department && <p className="mt-1 text-sm text-red-500">{errors.department}</p>}
                  </div>

                  {/* Year */}
                  <div>
                    <label htmlFor="year" className="block text-sm font-medium text-text dark:text-[#F8FAFC] mb-2">Year of Study <span className="text-red-500">*</span></label>
                    <select
                      id="year"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.year ? 'border-red-500 focus:ring-red-500' : 'border-border dark:border-[#334155] focus:border-primary focus:ring-primary'} bg-section dark:bg-[#0F172A] text-text dark:text-[#F8FAFC] focus:bg-white dark:focus:bg-[#1E293B] focus:ring-2 focus:outline-none transition-all appearance-none`}
                    >
                      <option value="">Select Year</option>
                      <option value="I">I Year</option>
                      <option value="II">II Year</option>
                      <option value="III">III Year</option>
                      <option value="IV">IV Year</option>
                    </select>
                    {errors.year && <p className="mt-1 text-sm text-red-500">{errors.year}</p>}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-text dark:text-[#F8FAFC] mb-2">Phone Number <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-border dark:border-[#334155] focus:border-primary focus:ring-primary'} bg-section dark:bg-[#0F172A] text-text dark:text-[#F8FAFC] focus:bg-white dark:focus:bg-[#1E293B] focus:ring-2 focus:outline-none transition-all`}
                    placeholder="9876543210"
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text dark:text-[#F8FAFC] mb-2">Why do you want to join? (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-3 rounded-xl border border-border dark:border-[#334155] bg-section dark:bg-[#0F172A] text-text dark:text-[#F8FAFC] focus:bg-white dark:focus:bg-[#1E293B] focus:border-primary focus:ring-2 focus:ring-primary focus:outline-none transition-all resize-none"
                    placeholder="Tell us briefly about your interests..."
                  ></textarea>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Application'
                  )}
                </button>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
