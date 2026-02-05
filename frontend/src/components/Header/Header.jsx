import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Bell } from 'lucide-react';
import { useState, useEffect, useContext } from 'react';
import { authContext } from '../../context/AuthContext';
import { socketContext } from '../../context/SocketContext';
import { BASE_URL } from '../../config';

const navLinks = [
  { path: '/home', display: 'Home' },
  { path: '/doctors', display: 'Find a Doctor' },
  { path: '/services', display: 'Services' },
  { path: '/contact', display: 'Contact' },
];

const Header = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const { user, role, token } = useContext(authContext);
  const { notifications, setNotifications } = useContext(socketContext);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const clearNotifications = async (isClearAll = true) => {
    try {
      await fetch(`${BASE_URL}/notifications/mark-read`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if(isClearAll) {
        setNotifications([]);
        setShowNotifications(false);
      } else {
        setNotifications(prev => prev.map(n => ({...n, isRead: true})));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <header className={`sticky top-0 z-[100] transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primaryColor rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:rotate-12 transition-transform">
            M
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-medical-gradient">
            Medicare
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-10">
            {navLinks
              .filter(link => role !== 'doctor' || link.path !== '/doctors')
              .map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `text-[16px] leading-7 font-[500] transition-all hover:text-primaryColor relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-primaryColor after:transition-all ${
                      isActive 
                        ? 'text-primaryColor after:w-full' 
                        : 'text-textColor dark:text-slate-400 after:w-0 hover:after:w-full'
                    }`
                  }
                >
                  {link.display}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          
          {/* Notifications */}
          {token && (
            <div className="relative">
               <button 
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    if (!showNotifications) {
                      // Mark notifications as read when opening
                      clearNotifications(false); // Call with false to not close if we want, but actually clearNotifications closes and clears. 
                      // Let's refine this.
                    }
                  }}
                  className="p-2 rounded-xl bg-gray-100 dark:bg-slate-800 text-textColor dark:text-slate-400 hover:ring-2 hover:ring-primaryColor transition-all relative"
                >
                  <Bell size={20} />
                  {notifications.filter(n => !n.isRead).length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900 font-bold">
                      {notifications.filter(n => !n.isRead).length}
                    </span>
                  )}
               </button>

               {showNotifications && (
                 <div className="absolute top-full right-0 mt-4 w-[300px] max-h-[400px] overflow-y-auto bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-700 py-4 z-[110] animate-in slide-in-from-top-2 duration-200">
                    <div className="px-6 pb-2 border-b dark:border-slate-700 flex justify-between items-center">
                       <h4 className="font-bold text-sm dark:text-slate-100">Notifications</h4>
                       <button onClick={() => clearNotifications(true)} className="text-[10px] text-primaryColor font-bold uppercase tracking-wider">Clear All</button>
                    </div>
                    {notifications.length === 0 ? (
                      <p className="px-6 py-8 text-center text-textColor dark:text-slate-500 text-sm italic">No new notifications</p>
                    ) : (
                      <ul className="divide-y dark:divide-slate-700">
                        {notifications.map((notif, i) => (
                          <li key={i} className={`px-6 py-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer ${!notif.isRead ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}>
                             <p className={`text-[13px] ${!notif.isRead ? 'font-bold' : 'font-medium'} text-headingColor dark:text-slate-200`}>{notif.message}</p>
                             <span className="text-[11px] text-textColor dark:text-slate-500 mt-1 block">
                                {new Date(notif.createdAt).toLocaleDateString([], {hour: '2-digit', minute:'2-digit'})}
                             </span>
                          </li>
                        ))}
                      </ul>
                    )}
                 </div>
               )}
            </div>
          )}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-gray-100 dark:bg-slate-800 text-textColor dark:text-slate-400 hover:ring-2 hover:ring-primaryColor transition-all"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21m8.966-8.966h-2.25M4.5 12H2.25m15.364-6.364l-1.591 1.591M6.759 17.241l-1.591 1.591m12.728 0l-1.591-1.591M6.759 6.759L5.168 5.168M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
            )}
          </button>

          {token && user ? (
            <div className="flex items-center gap-4">
              <Link to={`${role === 'doctor' ? '/doctors/profile/me' : '/users/profile/me'}`}>
                 <figure className="w-10 h-10 rounded-full border border-primaryColor cursor-pointer overflow-hidden">
                    {user?.photo ? (
                      <img src={user.photo} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-medical-gradient opacity-60 flex items-center justify-center text-white font-bold">
                        {user?.name?.charAt(0) || 'U'}
                      </div>
                    )}
                 </figure>
              </Link>
            </div>
          ) : (
            <Link to="/login">
              <button className="btn btn-primary hidden md:block">
                Login
              </button>
            </Link>
          )}

          <button 
            className="md:hidden p-2 text-textColor dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 shadow-xl animate-in slide-in-from-top duration-300">
          <ul className="p-6 flex flex-col gap-4">
            {navLinks
              .filter(link => role !== 'doctor' || link.path !== '/doctors')
              .map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-[18px] font-[500] flex items-center p-3 rounded-xl transition-all ${
                      isActive 
                        ? 'bg-primaryColor/10 text-primaryColor' 
                        : 'text-textColor dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  {link.display}
                </NavLink>
              </li>
            ))}
            <li className="pt-4 border-t border-gray-100 dark:border-slate-800">
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                <button className="w-full btn btn-primary">Login</button>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
