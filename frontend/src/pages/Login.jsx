import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, ChevronRight, Loader2 } from 'lucide-react';
import { BASE_URL } from '../config';
import { authContext } from '../context/AuthContext';
import axios from 'axios';

import { toast } from 'react-toastify';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { dispatch } = useContext(authContext);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(`${BASE_URL}/auth/login`, formData);
      const result = res.data;

      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: {
          user: result.data,
          token: result.token,
          role: result.role,
        },
      });

      toast.success(result.message);
      setLoading(false);
      navigate('/home');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[80vh] flex items-center px-5 lg:px-0 bg-slate-50/50 dark:bg-slate-900/50 py-20">
      <div className="container">
        <div className="w-full max-w-[1000px] mx-auto overflow-hidden glass-card flex flex-col md:flex-row bg-white/40 dark:bg-slate-800/40 shadow-2xl border-white/20 dark:border-slate-700">
          
          {/* Left Side - Promo/Branding */}
          <div className="hidden md:flex md:w-1/2 bg-medical-gradient p-12 flex-col justify-between text-white">
            <div>
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white font-bold text-2xl mb-8">
                M
              </div>
              <h2 className="text-4xl font-extrabold leading-tight mb-6">
                Your Health, <br /> Our Primary <br /> Priority.
              </h2>
              <p className="text-lg opacity-80 leading-relaxed max-w-[300px]">
                Access the best medical professionals and manage your health journey with ease.
              </p>
            </div>
            
            <div className="space-y-4">
               <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
                 <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <LogIn size={20} />
                 </div>
                 <p className="text-sm font-medium">Safe & Secure Authentication</p>
               </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="w-full md:w-1/2 p-10 md:p-16 bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm">
             <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-headingColor dark:text-slate-100 text-[28px] leading-tight font-[800] mb-2">
                Welcome Back!
              </h3>
              <p className="text-textColor dark:text-slate-400 font-medium mb-10">
                Please enter your credentials to login
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-headingColor dark:text-slate-300 flex items-center gap-2">
                    <Mail size={16} className="text-primaryColor" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-bold text-headingColor dark:text-slate-300 flex items-center gap-2">
                      <Lock size={16} className="text-primaryColor" />
                      Password
                    </label>
                    <Link to="/" className="text-xs font-semibold text-primaryColor hover:underline underline-offset-4">
                      Forgot Password?
                    </Link>
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                </div>

                <button
                  disabled={loading}
                  type="submit"
                  className="w-full btn btn-primary flex items-center justify-center gap-2 mt-4 hover:gap-4 group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : 'Sign In'}
                  {!loading && <ChevronRight size={20} className="transition-all" />}
                </button>

                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-100 dark:border-slate-800"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-transparent px-2 text-textColor/40 dark:text-slate-500 font-bold">Or continue with</span>
                  </div>
                </div>

                <p className="text-center text-textColor dark:text-slate-400 font-medium">
                  Don't have an account?{' '}
                  <Link to="/register" className="text-primaryColor font-bold hover:underline underline-offset-4 ml-1">
                    Sign Up Now
                  </Link>
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
