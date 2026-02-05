import { useState, useEffect } from 'react';
import { Plus, Trash2, Save, Loader2 } from 'lucide-react';
import { BASE_URL } from '../../config';
import { toast } from 'react-toastify';

const ProfileUpdate = ({ doctorData }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bio: '',
    specialization: '',
    ticketPrice: 0,
    hospital: '',
    qualifications: [],
    experiences: [],
    timeSlots: [],
    about: '',
    photo: null,
  });

  useEffect(() => {
    if (doctorData) {
      setFormData({
        name: doctorData?.name || '',
        email: doctorData?.email || '',
        phone: doctorData?.phone || '',
        bio: doctorData?.bio || '',
        specialization: doctorData?.specialization || '',
        ticketPrice: doctorData?.ticketPrice || 0,
        hospital: doctorData?.hospital || '',
        qualifications: doctorData?.qualifications || [],
        experiences: doctorData?.experiences || [],
        timeSlots: doctorData?.timeSlots || [],
        about: doctorData?.about || '',
        photo: doctorData?.photo || null,
      });
    }
  }, [doctorData]);

  const handleInputChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNestedInputChange = (key, index, e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updatedItems = [...prev[key]];
      updatedItems[index] = { ...updatedItems[index], [name]: value };
      return { ...prev, [key]: updatedItems };
    });
  };

  const addItem = (key, item) => {
    setFormData(prev => ({ ...prev, [key]: [...prev[key], item] }));
  };

  const deleteItem = (key, index) => {
    setFormData(prev => ({ ...prev, [key]: prev[key].filter((_, i) => i !== index) }));
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${BASE_URL}/doctors/${doctorData._id}`, {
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
      // We might want to trigger a re-fetch in the parent or reload
      window.location.reload(); 
    } catch (err) {
      setLoading(false);
      toast.error(err.message);
    }
  };

  return (
    <div className="glass-card p-10 bg-white dark:bg-slate-800 shadow-2xl">
      <h2 className="text-2xl font-bold text-headingColor dark:text-slate-100 mb-8 border-b dark:border-slate-700 pb-4">Profile Information</h2>
      
      <form onSubmit={handleUpdateProfile} className="space-y-10">
        <div className="grid sm:grid-cols-2 gap-8">
           <div className="space-y-2">
              <label className="text-sm font-bold text-headingColor dark:text-slate-300">Full Name*</label>
              <input name="name" type="text" value={formData.name} onChange={handleInputChange} placeholder="Full Name" className="input-field shadow-sm dark:bg-slate-700 dark:border-slate-600" required />
           </div>
           <div className="space-y-2">
              <label className="text-sm font-bold text-headingColor dark:text-slate-300">Email*</label>
              <input name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="Email" className="input-field shadow-sm bg-gray-50 dark:bg-slate-600 dark:border-slate-500" disabled />
           </div>
        </div>

         <div className="grid sm:grid-cols-4 gap-8">
            <div className="space-y-2">
               <label className="text-sm font-bold text-headingColor dark:text-slate-300">Phone*</label>
               <input name="phone" type="number" value={formData.phone} onChange={handleInputChange} placeholder="Phone" className="input-field shadow-sm dark:bg-slate-700 dark:border-slate-600" />
            </div>
            <div className="space-y-2">
               <label className="text-sm font-bold text-headingColor dark:text-slate-300">Specialization*</label>
               <select name="specialization" value={formData.specialization} onChange={handleInputChange} className="input-field shadow-sm cursor-pointer dark:bg-slate-700 dark:border-slate-600">
                  <option value="">Select</option>
                  <option value="surgeon">Surgeon</option>
                  <option value="neurologist">Neurologist</option>
                  <option value="dermatologist">Dermatologist</option>
                  <option value="physician">Physician</option>
               </select>
            </div>
            <div className="space-y-2">
               <label className="text-sm font-bold text-headingColor dark:text-slate-300">Hospital*</label>
               <input name="hospital" type="text" value={formData.hospital} onChange={handleInputChange} placeholder="Hospital Name" className="input-field shadow-sm dark:bg-slate-700 dark:border-slate-600" />
            </div>
            <div className="space-y-2">
               <label className="text-sm font-bold text-headingColor dark:text-slate-300">Ticket Price*</label>
               <input name="ticketPrice" type="number" value={formData.ticketPrice} onChange={handleInputChange} placeholder="500" className="input-field shadow-sm dark:bg-slate-700 dark:border-slate-600" />
            </div>
         </div>

         <div className="space-y-2">
            <label className="text-sm font-bold text-headingColor dark:text-slate-300">Bio (Short Description)*</label>
            <textarea name="bio" value={formData.bio} onChange={handleInputChange} placeholder="Write a short bio..." className="input-field shadow-sm dark:bg-slate-700 dark:border-slate-600 h-24 pt-4" maxLength={100} />
         </div>

        {/* Qualifications */}
        <div className="space-y-4">
           <div className="flex items-center justify-between">
              <h4 className="text-lg font-bold text-headingColor dark:text-slate-100">Qualifications</h4>
              <button 
                type="button"
                onClick={() => addItem('qualifications', { startingDate: '', endingDate: '', degree: '', university: '' })}
                className="btn bg-gray-900 dark:bg-slate-700 text-white text-xs py-2 px-4 rounded-xl flex items-center gap-2 hover:bg-black dark:hover:bg-slate-600"
              >
                 <Plus size={14} /> Add Qualification
              </button>
           </div>
           {formData.qualifications.map((item, index) => (
             <div key={index} className="grid sm:grid-cols-2 gap-4 p-6 bg-slate-50/50 dark:bg-slate-900/40 rounded-2xl border border-dashed border-primaryColor/20 relative group">
                <input name="startingDate" type="date" value={item.startingDate} onChange={(e) => handleNestedInputChange('qualifications', index, e)} className="input-field dark:bg-slate-800" placeholder="Start Date" />
                <input name="endingDate" type="date" value={item.endingDate} onChange={(e) => handleNestedInputChange('qualifications', index, e)} className="input-field dark:bg-slate-800" placeholder="End Date" />
                <input name="degree" type="text" value={item.degree} onChange={(e) => handleNestedInputChange('qualifications', index, e)} className="input-field dark:bg-slate-800" placeholder="Degree" />
                <input name="university" type="text" value={item.university} onChange={(e) => handleNestedInputChange('qualifications', index, e)} className="input-field dark:bg-slate-800" placeholder="University" />
                <button 
                  type="button"
                  onClick={() => deleteItem('qualifications', index)}
                  className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                  <Trash2 size={14} />
                </button>
             </div>
           ))}
        </div>

        {/* Experience */}
        <div className="space-y-4">
           <div className="flex items-center justify-between">
              <h4 className="text-lg font-bold text-headingColor dark:text-slate-100">Experiences</h4>
              <button 
                type="button"
                onClick={() => addItem('experiences', { startingDate: '', endingDate: '', position: '', hospital: '' })}
                className="btn bg-gray-900 dark:bg-slate-700 text-white text-xs py-2 px-4 rounded-xl flex items-center gap-2 hover:bg-black dark:hover:bg-slate-600"
              >
                 <Plus size={14} /> Add Experience
              </button>
           </div>
           {formData.experiences.map((item, index) => (
             <div key={index} className="grid sm:grid-cols-2 gap-4 p-6 bg-slate-50/50 dark:bg-slate-900/40 rounded-2xl border border-dashed border-primaryColor/20 relative group">
                <input name="startingDate" type="date" value={item.startingDate} onChange={(e) => handleNestedInputChange('experiences', index, e)} className="input-field dark:bg-slate-800" placeholder="Start Date" />
                <input name="endingDate" type="date" value={item.endingDate} onChange={(e) => handleNestedInputChange('experiences', index, e)} className="input-field dark:bg-slate-800" placeholder="End Date" />
                <input name="position" type="text" value={item.position} onChange={(e) => handleNestedInputChange('experiences', index, e)} className="input-field dark:bg-slate-800" placeholder="Position" />
                <input name="hospital" type="text" value={item.hospital} onChange={(e) => handleNestedInputChange('experiences', index, e)} className="input-field dark:bg-slate-800" placeholder="Hospital" />
                <button 
                  type="button"
                  onClick={() => deleteItem('experiences', index)}
                  className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                  <Trash2 size={14} />
                </button>
             </div>
           ))}
        </div>

        {/* Time Slots */}
        <div className="space-y-4">
           <div className="flex items-center justify-between">
              <h4 className="text-lg font-bold text-headingColor dark:text-slate-100">Available Time Slots</h4>
              <button 
                type="button"
                onClick={() => addItem('timeSlots', { day: 'Monday', startingTime: '10:00', endingTime: '11:00' })}
                className="btn bg-gray-900 dark:bg-slate-700 text-white text-xs py-2 px-4 rounded-xl flex items-center gap-2 hover:bg-black dark:hover:bg-slate-600"
              >
                 <Plus size={14} /> Add Time Slot
              </button>
           </div>
           {formData.timeSlots.map((item, index) => (
             <div key={index} className="grid sm:grid-cols-3 gap-4 p-6 bg-slate-50/50 dark:bg-slate-900/40 rounded-2xl border border-dashed border-primaryColor/20 relative group">
                <div className="space-y-2">
                   <label className="text-xs font-bold dark:text-slate-400">Day</label>
                   <select name="day" value={item.day} onChange={(e) => handleNestedInputChange('timeSlots', index, e)} className="input-field dark:bg-slate-800">
                      <option value="Monday">Monday</option>
                      <option value="Tuesday">Tuesday</option>
                      <option value="Wednesday">Wednesday</option>
                      <option value="Thursday">Thursday</option>
                      <option value="Friday">Friday</option>
                      <option value="Saturday">Saturday</option>
                      <option value="Sunday">Sunday</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-bold dark:text-slate-400">Start Time</label>
                   <input name="startingTime" type="time" value={item.startingTime} onChange={(e) => handleNestedInputChange('timeSlots', index, e)} className="input-field dark:bg-slate-800" />
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-bold dark:text-slate-400">End Time</label>
                   <input name="endingTime" type="time" value={item.endingTime} onChange={(e) => handleNestedInputChange('timeSlots', index, e)} className="input-field dark:bg-slate-800" />
                </div>
                <button 
                  type="button"
                  onClick={() => deleteItem('timeSlots', index)}
                  className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                  <Trash2 size={14} />
                </button>
             </div>
           ))}
        </div>

        <div className="space-y-2">
           <label className="text-sm font-bold text-headingColor dark:text-slate-300">About Me*</label>
           <textarea name="about" value={formData.about} onChange={handleInputChange} placeholder="Write a few lines about yourself..." className="input-field shadow-sm dark:bg-slate-700 dark:border-slate-600 h-40 pt-4" />
        </div>

        <button 
           type="submit" 
           disabled={loading}
           className="btn btn-primary w-full flex items-center justify-center gap-4 py-5 shadow-2xl disabled:opacity-70 disabled:cursor-not-allowed"
        >
           {loading ? <Loader2 className="animate-spin" size={24} /> : <Save size={24} />}
           {loading ? 'Updating...' : 'Update Profile Information'}
        </button>
      </form>
    </div>
  );
};

export default ProfileUpdate;
