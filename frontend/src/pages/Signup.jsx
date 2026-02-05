import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, UserCog, UserCircle, Upload, CheckCircle2, Loader2 } from 'lucide-react';
import { BASE_URL } from '../config';
import axios from 'axios';
import { toast } from 'react-toastify';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    gender: '',
    role: 'patient',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewURL, setPreviewURL] = useState('');

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileInputChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setPreviewURL(URL.createObjectURL(file));

    const uploadedImageUrl = "https://images.unsplash.com/photo-1559839734-2b71f1e3c770?auto=format&fit=crop&q=80&w=200&h=200"; 
    
    setFormData({ ...formData, photo: uploadedImageUrl });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(`${BASE_URL}/auth/register`, formData);
      const { message } = res.data;

      setLoading(false);
      toast.success(message);
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[80vh] flex items-center px-5 xl:px-0 bg-slate-50/50 dark:bg-slate-900/50 py-20">
      <div className="container">
        <div className="max-w-[1100px] mx-auto glass-card overflow-hidden flex flex-col lg:flex-row shadow-2xl bg-white/40 dark:bg-slate-800/40 border-white/20 dark:border-slate-700">
          
          {/* Left Side Illustration/Promo */}
          <div className="hidden lg:flex lg:w-[45%] bg-medical-gradient p-16 flex-col justify-center text-white relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_20%_20%,#fff_0%,transparent_50%)]"></div>
            
            <h2 className="text-4xl font-[800] leading-tight mb-8 relative z-10">
              Join Our <br /> Health <br /> Community
            </h2>
            
            <div className="space-y-8 relative z-10">
              {[
                'Quality care from top medical experts',
                'Seamless appointment bookings',
                'Patient record management'
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="bg-white/20 backdrop-blur-sm p-1.5 rounded-full">
                    <CheckCircle2 size={18} />
                  </div>
                  <p className="text-lg font-medium opacity-90">{text}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-16 bg-white/10 backdrop-blur-sm p-6 rounded-[30px] border border-white/10 flex items-center gap-6">
               <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-primaryColor font-bold text-xl">
                 DR
               </div>
               <div>
                 <p className="font-bold">Are you a doctor?</p>
                 <p className="text-sm opacity-70">Register and grow your practice with us.</p>
               </div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="w-full lg:w-[55%] p-10 lg:p-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
             <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-headingColor dark:text-slate-100 text-[32px] font-[800] mb-2 leading-tight">
                Get Started
              </h3>
              <p className="text-textColor dark:text-slate-400 font-medium mb-10">
                Create an account to access premium health features
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-headingColor dark:text-slate-300 flex items-center gap-2">
                    <User size={16} className="text-primaryColor" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter full name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-headingColor dark:text-slate-300 flex items-center gap-2">
                    <Mail size={16} className="text-primaryColor" />
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Email address"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-headingColor dark:text-slate-300 flex items-center gap-2">
                    <Lock size={16} className="text-primaryColor" />
                    Password
                  </label>
                  <input
                    type="password"
                    placeholder="Choose a password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-headingColor dark:text-slate-300 flex items-center gap-2">
                      <UserCog size={16} className="text-primaryColor" />
                      Role
                    </label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="input-field appearance-none cursor-pointer"
                    >
                      <option value="patient">Patient</option>
                      <option value="doctor">Doctor</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-headingColor flex items-center gap-2">
                      <UserCircle size={16} className="text-primaryColor" />
                      Gender
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="input-field appearance-none cursor-pointer"
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-5 pt-4">
                  <div className="w-16 h-16 rounded-full border-2 border-primaryColor/20 border-dashed flex items-center justify-center bg-gray-50 overflow-hidden">
                    {previewURL ? (
                      <img src={previewURL} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <User size={32} className="text-primaryColor/40" />
                    )}
                  </div>
                  <div className="relative cursor-pointer group">
                    <div className="btn bg-primaryColor/10 text-primaryColor flex items-center gap-2 group-hover:bg-primaryColor/20">
                      <Upload size={18} />
                      Upload Profile Photo
                    </div>
                    <input
                      type="file"
                      id="customFile"
                      accept=".jpg, .png"
                      onChange={handleFileInputChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                </div>

                <button
                  disabled={loading}
                  type="submit"
                  className="w-full btn btn-primary mt-6 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? <Loader2 className="animate-spin mx-auto" size={24} /> : 'Create Account'}
                </button>

                <p className="text-center text-textColor font-medium mt-6">
                  Already have an account?{' '}
                  <Link to="/login" className="text-primaryColor font-bold hover:underline underline-offset-4 ml-1">
                    Login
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

export default Signup;
