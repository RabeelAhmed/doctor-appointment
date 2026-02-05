import React, { useState } from 'react';
import DoctorCard from '../../components/DoctorCard';
import { Calendar, Loader2, MessageCircle } from 'lucide-react';
import useFetchData from '../../hooks/useFetchData';
import { BASE_URL } from '../../config';
import Chat from '../../components/Chat/Chat';

const MyBookings = () => {
  const { data: appointments, loading, error } = useFetchData(`${BASE_URL}/users/appointments/my-appointments`);
  const [chatAppt, setChatAppt] = useState(null);

  return (
    <div>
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
        <>
          {appointments?.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
               {appointments.map(appointment => (
                 appointment.doctor && (
                    <div key={appointment._id} className="relative group">
                        <DoctorCard doctor={appointment.doctor} />
                        
                        {/* Chat Button for Approved Appointments */}
                        {appointment.status === 'approved' && (
                            <button 
                                onClick={() => setChatAppt(appointment)}
                                className="absolute top-4 right-4 p-2 bg-primaryColor text-white rounded-full shadow-lg hover:bg-blue-600 transition-transform hover:scale-110 z-10"
                                title="Chat with Doctor"
                            >
                                <MessageCircle size={20} />
                            </button>
                        )}
                    </div>
                 )
               ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 glass-card dark:bg-slate-800/50">
               <div className="w-20 h-20 rounded-full bg-primaryColor/10 flex items-center justify-center text-primaryColor mb-6">
                  <Calendar size={40} />
               </div>
               <h2 className="text-2xl font-bold text-headingColor dark:text-slate-100 mb-2">No Appointments Yet!</h2>
               <p className="text-textColor dark:text-slate-400 font-medium text-center px-4">You haven't booked any appointments with our doctors.</p>
               <button className="btn btn-primary mt-8">Explore Doctors</button>
            </div>
          )}

          {/* Chat Modal */}
          {chatAppt && (
              <Chat 
                  appointmentId={chatAppt._id}
                  receiverId={chatAppt.doctor._id}
                  senderType="Patient"
                  recipientName={chatAppt.doctor.name}
                  status={chatAppt.status}
                  appointmentDate={chatAppt.appointmentDate}
                  onClose={() => setChatAppt(null)}
              />
          )}
        </>
      )}
    </div>
  );
};

export default MyBookings;
