import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, ArrowRight, UserCheck, Star, Users } from 'lucide-react';
import { authContext } from '../context/AuthContext';

const homeStats = [
  { label: 'Years of Experience', value: '15+', color: 'bg-yellowColor' },
  { label: 'Clinic Locations', value: '30+', color: 'bg-purpleColor' },
  { label: 'Patient Satisfaction', value: '100%', color: 'bg-irisBlueColor' },
];

const homeServices = [
  {
    title: 'Find a Doctor',
    desc: 'World-class care for everyone. Our health system offers unmatched, expert health care.',
    icon: <Search className="text-primaryColor" size={32} />,
    link: '/doctors',
    delay: 0.1
  },
  {
    title: 'Find a Location',
    desc: 'World-class care for everyone. Our health system offers unmatched, expert health care.',
    icon: <MapPin className="text-irisBlueColor" size={32} />,
    link: '/doctors',
    delay: 0.2
  },
  {
    title: 'Book Appointment',
    desc: 'World-class care for everyone. Our health system offers unmatched, expert health care.',
    icon: <Calendar className="text-yellowColor" size={32} />,
    link: '/doctors',
    delay: 0.3
  }
];

const Home = () => {
  const { role } = useContext(authContext);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-[60px] pb-[70px] xl:h-[800px] flex items-center overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primaryColor/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-irisBlueColor/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-[90px] items-center justify-between">
            {/* Hero Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-[570px]"
            >
              <h1 className="text-[44px] leading-[54px] md:text-[60px] md:leading-[70px] font-[800] dark:text-slate-100">
                We help patients live a <span className="text-primaryColor">healthy</span>, longer life.
              </h1>
              <p className="text__para mt-6 text-lg leading-8 italic dark:text-slate-400">
                Our team of dedicated professionals provides comprehensive healthcare tailored to your needs. From routine checkups to specialized treatments, we're here for you at every step.
              </p>
              
              <div className="mt-8 flex flex-wrap gap-4">
                {role !== 'doctor' && (
                  <Link to="/doctors">
                    <button className="btn btn-primary shadow-xl hover:-translate-y-1">
                      Request an Appointment
                    </button>
                  </Link>
                )}
                <button  
                  onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-2 font-semibold text-headingColor dark:text-slate-200 hover:text-primaryColor transition-colors"
                >
                  <div className="w-10 h-10 border border-gray-200 dark:border-slate-700 rounded-full flex items-center justify-center">
                    <ArrowRight size={20} />
                  </div>
                  Watch How it Works
                </button>
              </div>

              {/* Statistics */}
              <div className="mt-[30px] lg:mt-[70px] flex flex-row items-center gap-5 lg:gap-[40px]">
                {homeStats.map((stat, index) => (
                  <div key={index}>
                    <h2 className="text-[32px] lg:text-[44px] leading-tight font-[800] dark:text-slate-100">
                      {stat.value}
                    </h2>
                    <span className={`w-[100px] h-2 ${stat.color} rounded-full block mt-[-8px] opacity-70`}></span>
                    <p className="text__para mt-2 text-sm font-medium dark:text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero Image / Visual Element */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative flex justify-end gap-[30px]"
            >
              <div className="glass-card p-4 translate-y-12 shadow-2xl z-10 hidden sm:block dark:bg-slate-800/50 dark:border-slate-700">
                 <div className="flex items-center gap-3">
                   <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                     <UserCheck size={24} />
                   </div>
                   <div>
                     <p className="text-xs font-semibold text-textColor dark:text-slate-400">Verified Doctors</p>
                     <p className="text-lg font-bold dark:text-slate-100">500+</p>
                   </div>
                 </div>
              </div>

              <div className="relative">
                <div className="w-[300px] h-[450px] md:w-[400px] md:h-[550px] rounded-[30px] overflow-hidden shadow-2xl border-8 border-white">
                  <div className="w-full h-full bg-medical-gradient opacity-80 flex items-center justify-center">
                     <div className="text-white text-center p-10">
                        <Star size={48} className="mx-auto mb-4 text-yellowColor fill-yellowColor" />
                        <h3 className="text-2xl font-bold mb-2">Rated 4.9/5</h3>
                        <p className="opacity-80">By over 10,000 happy patients nationwide.</p>
                     </div>
                  </div>
                  {/* <img src={heroImg01} alt="" className="w-full object-cover" /> */}
                </div>
                
                {/* Floating UI Elements */}
                <div className="absolute -bottom-10 -left-10 glass-card p-5 shadow-2xl hidden lg:block border-l-4 border-primaryColor dark:bg-slate-800/50 dark:border-slate-700 dark:border-l-primaryColor">
                   <div className="flex items-center gap-4">
                     <div className="w-14 h-14 rounded-2xl bg-primaryColor/10 flex items-center justify-center text-primaryColor">
                       <Users size={30} />
                     </div>
                     <div>
                       <h4 className="font-bold text-lg dark:text-slate-100">Active Patients</h4>
                       <div className="flex -space-x-2 mt-1">
                         {[1,2,3,4].map(i => (
                           <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-gray-200 dark:bg-slate-700"></div>
                         ))}
                         <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-primaryColor text-white text-[10px] flex items-center justify-center font-bold">
                           +2k
                         </div>
                       </div>
                     </div>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-[100px] bg-white dark:bg-slate-900">
        <div className="container">
          <div className="lg:w-[470px] mx-auto text-center">
            <h2 className="text-[44px] leading-tight font-bold dark:text-slate-100">
              Providing the best medical services
            </h2>
            <p className="text__para mt-4 dark:text-slate-400">
              World-class care for everyone. Our health system offers unmatched, expert health care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-[60px]">
            {homeServices
              .filter(service => role !== 'doctor' || service.link !== '/doctors')
              .map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: service.delay }}
                className="group p-8 rounded-3xl border border-gray-100 dark:border-slate-800 hover:border-primaryColor/20 dark:hover:border-primaryColor/30 hover:shadow-2xl hover:shadow-primaryColor/10 transition-all duration-300 dark:bg-slate-800/20"
              >
                <div className="w-16 h-16 rounded-2xl bg-gray-50 dark:bg-slate-700/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-[24px] font-bold mt-6 text-headingColor dark:text-slate-100">
                  {service.title}
                </h3>
                <p className="text__para mt-4 text-base dark:text-slate-400">
                  {service.desc}
                </p>
                <Link 
                  to={service.link}
                  className="w-12 h-12 rounded-full border border-gray-200 dark:border-slate-700 mt-8 flex items-center justify-center group-hover:bg-primaryColor group-hover:border-none group-hover:text-white dark:text-slate-300 transition-all transform group-hover:rotate-45"
                >
                  <ArrowRight size={20} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Section (About) */}
      <section id="how-it-works" className="py-[100px] bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
        <div className="container">
           <div className="flex flex-col lg:flex-row items-center justify-between gap-20">
              {/* Image Side */}
              <div className="relative lg:w-1/2">
                 <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-medical-gradient rounded-[50px] rotate-6 opacity-10 absolute -inset-2"></div>
                 <div className="relative glass-card overflow-hidden p-2 dark:bg-slate-800/80 dark:border-slate-700">
                    <div className="aspect-square bg-white dark:bg-slate-700/50 rounded-xl flex items-center justify-center">
                       <span className="text-8xl">🏥</span>
                    </div>
                 </div>
                 
                 {/* Floating Note */}
                 <motion.div 
                   animate={{ y: [0, -20, 0] }}
                   transition={{ duration: 4, repeat: Infinity }}
                   className="absolute top-10 -right-10 bg-white dark:bg-slate-800 shadow-2xl rounded-2xl p-6 hidden md:block border border-gray-100 dark:border-slate-700"
                 >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <p className="text-sm font-bold opacity-60 dark:text-slate-400">Consultation Tips</p>
                    </div>
                    <ul className="space-y-3">
                      <li className="flex items-center gap-2 text-sm font-medium dark:text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-primaryColor"></div>
                        Prepare your questions
                      </li>
                      <li className="flex items-center gap-2 text-sm font-medium dark:text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-primaryColor"></div>
                        Check your insurance
                      </li>
                    </ul>
                 </motion.div>
              </div>

              {/* Content Side */}
              <div className="lg:w-1/2">
                 <h2 className="text-[44px] leading-tight font-bold dark:text-slate-100">
                    Get virtual treatment <br className="hidden md:block" /> anytime.
                 </h2>
                 <ul className="mt-8 space-y-5">
                    {[
                      'Schedule appointments directly from our app.',
                      'Search for your physician and contact their office.',
                      'View our physicians who are accepting new patients.'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="mt-1 flex-shrink-0 w-6 h-6 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center">
                          <UserCheck size={14} />
                        </div>
                        <p className="text-[16px] leading-7 font-medium text-textColor dark:text-slate-400">
                          {item}
                        </p>
                      </li>
                    ))}
                 </ul>
                 <button className="btn btn-primary mt-10 hover:shadow-2xl">
                    Learn More
                 </button>
              </div>
           </div>
        </div>
      </section>
    </>
  );
};

export default Home;
