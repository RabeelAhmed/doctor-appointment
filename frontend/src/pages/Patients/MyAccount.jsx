import { useContext, useState } from 'react';
import { authContext } from '../../context/AuthContext';
import MyBookings from './MyBookings';
import Profile from './Profile';
import { LogOut, Settings, Calendar, Loader2 } from 'lucide-react';
import useFetchData from '../../hooks/useFetchData';
import { BASE_URL } from '../../config';

const MyAccount = () => {
  const { dispatch } = useContext(authContext);
  const [tab, setTab] = useState('bookings');
  const { data: userData, loading, error } = useFetchData(`${BASE_URL}/users/profile/me`);

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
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

        {!loading && !error && userData && (
          <div className="grid md:grid-cols-3 gap-10">
            <div className="pb-[50px] px-[30px] rounded-3xl glass-card h-fit dark:bg-slate-800">
              <div className="flex items-center justify-center">
                <figure className="w-[100px] h-[100px] rounded-full border-2 border-primaryColor p-1 mt-10 overflow-hidden">
                   {userData?.photo ? (
                     <img src={userData.photo} alt="" className="w-full h-full rounded-full object-cover" />
                   ) : (
                     <div className="w-full h-full rounded-full bg-medical-gradient opacity-60 flex items-center justify-center text-white text-3xl font-bold">
                        {userData?.name?.charAt(0) || 'P'}
                     </div>
                   )}
                </figure>
              </div>

              <div className="text-center mt-4">
                <h3 className="text-[18px] leading-[30px] text-headingColor dark:text-slate-100 font-bold">
                  {userData?.name || 'Patient Name'}
                </h3>
                <p className="text-textColor dark:text-slate-400 text-[15px] leading-6 font-medium">
                  {userData?.email || 'patient@email.com'}
                </p>
                <p className="text-textColor dark:text-slate-400 text-[15px] leading-6 font-medium">
                  Blood Group: <span className="ml-2 text-headingColor dark:text-slate-100 text-[22px]">{userData?.bloodGroup || 'Not set'}</span>
                </p>
              </div>

              <div className="mt-[50px] md:mt-[80px] space-y-4">
                <button
                  onClick={handleLogout}
                  className="w-full bg-[#181A1E] dark:bg-slate-700 p-3 text-[16px] leading-7 rounded-2xl text-white flex items-center justify-center gap-2 hover:bg-black dark:hover:bg-slate-600 transition-all"
                >
                  <LogOut size={18} />
                  Logout
                </button>
                <button className="w-full bg-red-600 p-3 text-[16px] leading-7 rounded-2xl text-white hover:bg-red-700 transition-all shadow-lg shadow-red-200/20">
                  Delete account
                </button>
              </div>
            </div>

            <div className="md:col-span-2 md:px-[30px]">
              <div className="flex items-center gap-4 mb-10 border-b border-solid border-[#0066ff34] dark:border-slate-700">
                <button
                  onClick={() => setTab('bookings')}
                  className={`${
                    tab === 'bookings' && 'bg-primaryColor text-white font-bold'
                  } p-3 px-5 rounded-t-xl text-headingColor dark:text-slate-300 font-semibold text-[16px] leading-7 transition-all flex items-center gap-2`}
                >
                  <Calendar size={18} />
                  My Bookings
                </button>

                <button
                  onClick={() => setTab('settings')}
                  className={`${
                    tab === 'settings' && 'bg-primaryColor text-white font-bold'
                  } p-3 px-5 rounded-t-xl text-headingColor dark:text-slate-300 font-semibold text-[16px] leading-7 transition-all flex items-center gap-2`}
                >
                  <Settings size={18} />
                  Profile Settings
                </button>
              </div>

              <div className="animate-in fade-in slide-in-from-bottom-5 duration-500">
                {tab === 'bookings' && <MyBookings />}
                {tab === 'settings' && <Profile user={userData} />}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyAccount;
