import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section className="py-20 px-4 bg-slate-50/50 dark:bg-slate-900/50 transition-colors duration-300">
      <div className="container">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[44px] font-bold leading-tight dark:text-slate-100">Contact Us</h2>
            <p className="text__para mt-4 dark:text-slate-400">
              Got a technical issue? Want to send feedback about a beta feature? Let us know.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="md:col-span-1 space-y-6">
              {[
                { icon: <Mail size={24} />, title: 'Email Us', info: 'support@medicare.com', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' },
                { icon: <Phone size={24} />, title: 'Call Us', info: '+1 234 567 890', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' },
                { icon: <MapPin size={24} />, title: 'Visit Us', info: '123 Medical Plaza, NY', color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' }
              ].map((item, i) => (
                <div key={i} className="glass-card p-8 flex items-start gap-5">
                   <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                      {item.icon}
                   </div>
                   <div>
                      <h4 className="font-bold text-headingColor dark:text-slate-100">{item.title}</h4>
                      <p className="text-textColor dark:text-slate-400 font-medium opacity-80 mt-1">{item.info}</p>
                   </div>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700"
              >
                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-headingColor dark:text-slate-300">Your Name</label>
                      <input type="text" placeholder="John Doe" className="input-field shadow-sm dark:bg-slate-700 dark:border-slate-600" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-headingColor dark:text-slate-300">Email Address</label>
                      <input type="email" placeholder="john@example.com" className="input-field shadow-sm dark:bg-slate-700 dark:border-slate-600" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-headingColor dark:text-slate-300">Subject</label>
                    <input type="text" placeholder="How can we help?" className="input-field shadow-sm dark:bg-slate-700 dark:border-slate-600" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-headingColor dark:text-slate-300">Message</label>
                    <textarea 
                      rows="6" 
                      placeholder="Leave a comment..." 
                      className="input-field shadow-sm resize-none dark:bg-slate-700 dark:border-slate-600"
                    ></textarea>
                  </div>

                  <button className="btn btn-primary w-full sm:w-auto flex items-center justify-center gap-2 hover:gap-4 group">
                    Send Message
                    <Send size={18} className="transition-all" />
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
