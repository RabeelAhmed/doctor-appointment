import { useState } from 'react';
import { User, Mail, Droplet, UserCircle, Save, Loader2 } from 'lucide-react';
import { BASE_URL } from '../../config';
import { toast } from 'react-toastify';

const Profile = ({ user }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    photo: user?.photo || null,
    gender: user?.gender || '',
    bloodGroup: user?.bloodGroup || '',
  });

  const handleInputChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${BASE_URL}/users/${user._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message);
      }

      setLoading(false);
      toast.success(result.message);
      window.location.reload();
    } catch (err) {
      setLoading(false);
      toast.error(err.message);
    }
  };

  return (
    <div className="glass-card p-10 dark:bg-slate-800">
      <form onSubmit={handleUpdate} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-headingColor dark:text-slate-300 flex items-center gap-2">
              <User size={16} className="text-primaryColor" /> Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="input-field shadow-sm dark:bg-slate-700 dark:border-slate-600"
              placeholder="Full Name"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-headingColor dark:text-slate-300 flex items-center gap-2">
              <Mail size={16} className="text-primaryColor" /> Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              className="input-field shadow-sm bg-gray-50 dark:bg-slate-600 dark:border-slate-500 cursor-not-allowed"
              placeholder="Email address"
              disabled
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-headingColor dark:text-slate-300 flex items-center gap-2">
               <Droplet size={16} className="text-primaryColor" /> Blood Group
            </label>
            <input
              type="text"
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleInputChange}
              className="input-field shadow-sm dark:bg-slate-700 dark:border-slate-600"
              placeholder="Blood Group (e.g. A+)"
            />
          </div>
          <div className="space-y-2">
             <label className="text-sm font-bold text-headingColor dark:text-slate-300 flex items-center gap-2">
               <UserCircle size={16} className="text-primaryColor" /> Gender
             </label>
             <select
               name="gender"
               value={formData.gender}
               onChange={handleInputChange}
               className="input-field shadow-sm dark:bg-slate-700 dark:border-slate-600"
             >
               <option value="">Select</option>
               <option value="male">Male</option>
               <option value="female">Female</option>
               <option value="other">Other</option>
             </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full flex items-center justify-center gap-2 shadow-xl py-4 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
          {loading ? 'Updating...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default Profile;
