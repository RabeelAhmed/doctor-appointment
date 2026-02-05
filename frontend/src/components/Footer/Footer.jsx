import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

const socialLinks = [
  { icon: <Facebook />, path: '#' },
  { icon: <Instagram />, path: '#' },
  { icon: <Twitter />, path: '#' },
  { icon: <Linkedin />, path: '#' },
  { icon: <Github />, path: '#' },
];

const quickLinks01 = [
  { path: '/home', display: 'Home' },
  { path: '/', display: 'About Us' },
  { path: '/services', display: 'Services' },
  { path: '/', display: 'Blog' },
];

const quickLinks02 = [
  { path: '/doctors', display: 'Find a Doctor' },
  { path: '/', display: 'Request an Appointment' },
  { path: '/', display: 'Find a Location' },
  { path: '/', display: 'Get a Opinion' },
];

const quickLinks03 = [
  { path: '/', display: 'Donate' },
  { path: '/contact', display: 'Contact Us' },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 pt-20 pb-10">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between flex-wrap gap-[30px]">
          <div className="md:max-w-[300px]">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primaryColor rounded-lg flex items-center justify-center text-white font-bold text-lg">
                M
              </div>
              <span className="text-xl font-bold text-headingColor dark:text-slate-100">Medicare</span>
            </Link>
            <p className="text-[16px] leading-7 font-[400] text-textColor dark:text-slate-400 mb-6">
              World-class care for everyone. Our health system offers unmatched, expert health care from the lab to the clinic.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="w-10 h-10 border border-gray-200 dark:border-slate-700 rounded-full flex items-center justify-center text-textColor dark:text-slate-400 transition-all hover:bg-primaryColor hover:border-none hover:text-white dark:hover:text-white"
                >
                  {link.icon}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[20px] leading-[30px] font-[700] mb-6 text-headingColor dark:text-slate-100">Quick Links</h2>
            <ul className="flex flex-col gap-4">
              {quickLinks01.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="text-[16px] leading-7 font-[400] text-textColor dark:text-slate-400 hover:text-primaryColor dark:hover:text-primaryColor transition-colors">
                    {link.display}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[20px] leading-[30px] font-[700] mb-6 text-headingColor dark:text-slate-100">I want to:</h2>
            <ul className="flex flex-col gap-4">
              {quickLinks02.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="text-[16px] leading-7 font-[400] text-textColor dark:text-slate-400 hover:text-primaryColor dark:hover:text-primaryColor transition-colors">
                    {link.display}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[20px] leading-[30px] font-[700] mb-6 text-headingColor dark:text-slate-100">Support</h2>
            <ul className="flex flex-col gap-4">
              {quickLinks03.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="text-[16px] leading-7 font-[400] text-textColor dark:text-slate-400 hover:text-primaryColor dark:hover:text-primaryColor transition-colors">
                    {link.display}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 text-center border-t border-gray-100 dark:border-slate-800 pt-8">
          <p className="text-[14px] leading-7 font-[400] text-textColor dark:text-slate-500 italic">
            Copyright © {year} developed by Me. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
