import React from 'react';
import { Shield, Heart, Zap, UserPlus, Activity, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const servicesData = [
  { title: 'Cardiology', desc: 'Heart health specialists providing comprehensive care and diagnostic services.', icon: <Heart className="text-pink-500" />, color: 'bg-pink-50' },
  { title: 'Neurology', desc: 'Expert care for neurological conditions and nervous system disorders.', icon: <Zap className="text-yellow-500" />, color: 'bg-yellow-50' },
  { title: 'Pediatrics', desc: 'Compassionate medical care for children from birth through adolescence.', icon: <UserPlus className="text-blue-500" />, color: 'bg-blue-50' },
  { title: 'Orthopedics', desc: 'Treatment for bone, joint, and muscle conditions for better mobility.', icon: <Shield className="text-green-500" />, color: 'bg-green-50' },
  { title: 'Oncology', desc: 'Leading-edge cancer treatment and compassionate patient support.', icon: <Activity className="text-red-500" />, color: 'bg-red-50' },
  { title: 'General Surgery', desc: 'Providing safe and effective surgical solutions for various medical needs.', icon: <Database className="text-purple-500" />, color: 'bg-purple-50' },
];

const Services = () => {
  return (
    <section className="py-20 bg-slate-50/50 dark:bg-slate-900/50">
      <div className="container">
        <div className="text-center max-w-[600px] mx-auto mb-16">
          <h2 className="text-[44px] font-bold leading-tight dark:text-slate-100">Our Medical Services</h2>
          <p className="text__para mt-4 dark:text-slate-400">
            We offer a wide range of specialized medical services to ensure you receive the best care possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-card p-10 hover:shadow-2xl hover:border-primaryColor/10 group cursor-default"
            >
              <div className={`w-14 h-14 rounded-2xl ${service.color} dark:bg-slate-800 flex items-center justify-center transition-transform group-hover:scale-110 mb-6`}>
                {React.cloneElement(service.icon, { size: 28 })}
              </div>
              <h3 className="text-2xl font-bold text-headingColor dark:text-slate-100 mb-4">{service.title}</h3>
              <p className="text-textColor dark:text-slate-400 leading-7 font-medium opacity-80">{service.desc}</p>
              
              <div className="mt-8 flex items-center justify-between">
                <span className="text-xs font-bold text-primaryColor tracking-widest uppercase opacity-60">Learn more</span>
                <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-slate-700 flex items-center justify-center text-textColor dark:text-slate-200 group-hover:bg-primaryColor group-hover:text-white transition-colors">
                  <ArrowRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Helper component for Arrow icon in case it's not imported
const ArrowRight = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default Services;
