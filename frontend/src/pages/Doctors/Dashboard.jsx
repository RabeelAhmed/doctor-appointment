import { useState, useContext } from 'react';
import { Star, AlertCircle, Calendar, UserCheck, Settings, LogOut, Loader2, X, MessageCircle, CreditCard } from 'lucide-react';
import DoctorAbout from './DoctorAbout';
import ProfileUpdate from './ProfileUpdate';
import { authContext } from '../../context/AuthContext';
import useFetchData from '../../hooks/useFetchData';
import { BASE_URL } from '../../config';
import { toast } from 'react-toastify';
import Chat from '../../components/Chat/Chat';

const DoctorDashboard = () => {
  const [tab, setTab] = useState('overview');
  const [chatAppt, setChatAppt] = useState(null);
  const { token, dispatch } = useContext(authContext);
  const { data: doctorData, loading, error } = useFetchData(`${BASE_URL}/doctors/profile/me`);

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const handleStatusUpdate = async (appointmentId, status) => {
    try {
      const res = await fetch(`${BASE_URL}/appointments/${appointmentId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message);
      }

      toast.success(result.message);
      window.location.reload(); 
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handlePaymentUpdate = async (appointmentId, isPaid) => {
    try {
      const res = await fetch(`${BASE_URL}/appointments/${appointmentId}/payment`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ isPaid })
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message);
      }

      toast.success(result.message);
      window.location.reload(); 
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <section className="py-20 bg-slate-50/50 dark:bg-slate-900 transition-colors duration-300">
      <div className="container">
        {loading && !error && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="animate-spin text-primaryColor" size={48} />
          </div>
        )}
        
        {error && !loading && (
          <div className="flex items-center justify-center py-20">
            <p className="text-red-500 font-bold text-lg">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Sidebar Tabs */}
            <div className="glass-card p-8 h-fit dark:bg-slate-800">
               <div className="space-y-4">
                  {[
                    { id: 'overview', label: 'Overview', icon: <Calendar size={20} /> },
                    { id: 'appointments', label: 'Appointments', icon: <UserCheck size={20} /> },
                    { id: 'profile', label: 'Profile Settings', icon: <Settings size={20} /> }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setTab(item.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${
                        tab === item.id 
                          ? 'bg-primaryColor text-white shadow-lg shadow-blue-200' 
                          : 'text-headingColor dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 hover:shadow-md'
                      }`}
                    >
                      {item.icon}
                      <span className="font-bold">{item.label}</span>
                    </button>
                  ))}

                  <div className="mt-10 pt-10 border-t dark:border-slate-700 space-y-4">
                     <button
                       onClick={handleLogout}
                       className="w-full flex items-center gap-4 p-4 rounded-2xl bg-slate-900 dark:bg-slate-700 text-white hover:bg-black dark:hover:bg-slate-600 transition-all font-bold"
                     >
                       <LogOut size={20} />
                       Logout
                     </button>
                     <button className="w-full p-4 rounded-2xl bg-red-600 text-white hover:bg-red-700 transition-all font-bold">
                       Delete Account
                     </button>
                  </div>
               </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
               <div className="animate-in fade-in slide-in-from-right-5 duration-500">
                  {tab === 'overview' && (
                    <div className="space-y-8">
                       <div className="flex items-center gap-8 p-6 glass-card bg-white dark:bg-slate-800">
                          <div className="w-[120px] h-[120px] rounded-3xl overflow-hidden bg-medical-gradient opacity-60 flex items-center justify-center text-white text-4xl font-bold">
                             {doctorData?.photo ? (
                               <img src={doctorData.photo} className="w-full h-full object-cover" alt="" />
                             ) : (
                               doctorData?.name?.charAt(0) || 'DR'
                             )}
                          </div>
                          <div>
                             <span className="bg-[#CCF0F3] dark:bg-irisBlueColor/10 text-irisBlueColor py-1 px-4 text-[12px] font-bold rounded">
                                {doctorData?.specialization || 'Not Specified'}
                             </span>
                             <h3 className="text-2xl font-bold text-headingColor dark:text-slate-100 mt-3">
                                {doctorData?.name || 'Doctor Name'}
                             </h3>
                             <div className="flex items-center gap-2 mt-2">
                                <Star size={16} className="text-yellowColor fill-yellowColor" />
                                <span className="font-bold text-headingColor dark:text-slate-200">
                                   {doctorData?.averageRating || 0}
                                </span>
                                <span className="text-textColor dark:text-slate-500 opacity-60 text-sm">
                                   ({doctorData?.totalRating || 0})
                                </span>
                             </div>
                             {doctorData?.hospital && (
                               <p className="text-xs text-textColor dark:text-slate-400 mt-2 italic">
                                 At {doctorData.hospital}
                               </p>
                             )}
                          </div>
                       </div>
                       
                       <div className="grid sm:grid-cols-2 gap-6">
                          <div className="p-6 glass-card bg-white dark:bg-slate-800 border-l-4 border-blue-500">
                             <p className="text-textColor dark:text-slate-400 font-bold uppercase text-xs tracking-wider">Total Patients</p>
                             <h2 className="text-4xl font-extrabold text-headingColor dark:text-slate-100 mt-2">
                                {doctorData?.totalPatients || 0}+
                             </h2>
                          </div>
                          <div className="p-6 glass-card bg-white dark:bg-slate-800 border-l-4 border-purple-500">
                             <p className="text-textColor dark:text-slate-400 font-bold uppercase text-xs tracking-wider">Total Earnings</p>
                             <h2 className="text-4xl font-extrabold text-headingColor dark:text-slate-100 mt-2">
                                ${doctorData?.earnings || 0}
                             </h2>
                          </div>
                       </div>

                       <div className="p-8 glass-card bg-white dark:bg-slate-800">
                          <h4 className="text-xl font-bold mb-6 dark:text-slate-100">Upcoming Appointments</h4>
                          <div className="text-center py-10 opacity-40 italic dark:text-slate-400">
                             No upcoming appointments for today.
                          </div>
                       </div>
                    </div>
                  )}

                  {tab === 'appointments' && (
                     <div className="glass-card p-10 bg-white dark:bg-slate-800">
                        <h4 className="text-xl font-bold mb-8 dark:text-slate-100">Recent Bookings</h4>
                        {!doctorData?.appointments?.length ? (
                          <div className="text-center py-10 opacity-40 italic dark:text-slate-400">No appointments found.</div>
                        ) : (
                        <div className="overflow-x-auto">
                           <table className="w-full text-left">
                              <thead className="bg-gray-50 dark:bg-slate-700/50 border-b border-gray-100 dark:border-slate-700">
                                 <tr>
                                    <th className="py-4 px-4 font-bold text-sm text-textColor dark:text-slate-300 uppercase">Patient</th>
                                    <th className="py-4 px-4 font-bold text-sm text-textColor dark:text-slate-300 uppercase">Gender</th>
                                    <th className="py-4 px-4 font-bold text-sm text-textColor dark:text-slate-300 uppercase">Payment</th>
                                    <th className="py-4 px-4 font-bold text-sm text-textColor dark:text-slate-300 uppercase">Status</th>
                                    <th className="py-4 px-4 font-bold text-sm text-textColor dark:text-slate-300 uppercase">Action</th>
                                 </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                                 {doctorData.appointments.map((item) => (
                                   <tr key={item._id} className="hover:bg-gray-50/50 dark:hover:bg-slate-700/30 transition-colors">
                                      <td className="py-4 px-4">
                                         <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primaryColor/10 flex items-center justify-center text-primaryColor font-bold overflow-hidden">
                                               {item.user?.photo ? <img src={item.user.photo} className="w-full h-full object-cover" alt="" /> : item.user?.name?.charAt(0)}
                                            </div>
                                            <div>
                                               <p className="font-bold text-headingColor dark:text-slate-200">{item.user?.name}</p>
                                               <p className="text-xs text-textColor dark:text-slate-500">{new Date(item.createdAt).toLocaleDateString()}</p>
                                            </div>
                                         </div>
                                      </td>
                                      <td className="py-4 px-4 text-sm text-textColor dark:text-slate-400 capitalize">{item.user?.gender || 'N/A'}</td>
                                      <td className="py-4 px-4">
                                         <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.isPaid ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                            {item.isPaid ? 'Paid' : 'Unpaid'}
                                         </span>
                                      </td>
                                      <td className="py-4 px-4">
                                         <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                            item.status === 'approved' ? 'bg-green-100 text-green-600' : 
                                            item.status === 'cancelled' ? 'bg-red-100 text-red-600' : 
                                            'bg-yellow-100 text-yellow-600'
                                         }`}>
                                            {item.status}
                                         </span>
                                      </td>
                                      <td className="py-4 px-4">
                                         <div className="flex items-center gap-2">
                                            {item.status === 'pending' && (
                                              <>
                                                <button 
                                                  onClick={() => handleStatusUpdate(item._id, 'approved')}
                                                  className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors" title="Approve">
                                                  <UserCheck size={16} />
                                                </button>
                                                <button 
                                                  onClick={() => handleStatusUpdate(item._id, 'cancelled')}
                                                  className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors" title="Cancel">
                                                  <X size={16} />
                                                </button>
                                              </>
                                            )}
                                            {item.status === 'approved' && (
                                                <button 
                                                  onClick={() => setChatAppt(item)}
                                                  className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors" title="Chat">
                                                  <MessageCircle size={16} />
                                                </button>
                                            )}
                                            {!item.isPaid && (
                                                 <button 
                                                   onClick={() => handlePaymentUpdate(item._id, true)}
                                                   className="p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors" title="Mark as Paid">
                                                   <CreditCard size={16} />
                                                 </button>
                                             )}
                                         </div>
                                      </td>
                                   </tr>
                                 ))}
                              </tbody>
                           </table>
                        </div>
                        )}
                     </div>
                  )}

                  {tab === 'profile' && <ProfileUpdate doctorData={doctorData} />}
               </div>
            </div>

            {/* Chat Modal */}
            {chatAppt && (
              <Chat 
                  appointmentId={chatAppt._id}
                  receiverId={chatAppt.user._id} 
                  senderType="Doctor"
                  recipientName={chatAppt.user.name}
                  status={chatAppt.status}
                  appointmentDate={chatAppt.appointmentDate}
                  onClose={() => setChatAppt(null)}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default DoctorDashboard;
