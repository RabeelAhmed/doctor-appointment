import React, { useState } from 'react';
import { BASE_URL } from '../../config';
import { toast } from 'react-toastify';
import { Loader2 } from 'lucide-react';

const SidePanel = ({ doctorId, ticketPrice, timeSlots: doctorTimeSlots }) => {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleBooking = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      toast.error('Please login to book an appointment');
      return;
    }

    if (selectedSlot === null) {
      toast.error('Please select a time slot first!');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          doctor: doctorId,
          ticketPrice: ticketPrice || 500,
          appointmentDate: new Date().toISOString(), // In a real app, this might be a specific date picker
          timeSlot: selectedSlot
        })
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message);
      }

      setLoading(false);
      toast.success(result.message);
      // Optionally redirect or refresh
    } catch (err) {
      setLoading(false);
      toast.error(err.message);
    }
  };

  // Default slots if none provided
  const timeSlots = doctorTimeSlots?.length > 0 ? doctorTimeSlots : [
    { day: 'Sunday', startingTime: '16:00', endingTime: '21:30' },
    { day: 'Tuesday', startingTime: '16:00', endingTime: '21:30' },
    { day: 'Wednesday', startingTime: '16:00', endingTime: '21:30' }
  ];

  return (
    <div className="shadow-panelShadow p-8 rounded-3xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 sticky top-[120px]">
      <div className="flex items-center justify-between">
        <p className="text__para mt-0 font-bold dark:text-slate-300">Ticket Price</p>
        <span className="text-[18px] lg:text-[24px] font-bold text-headingColor dark:text-slate-100">
           {ticketPrice || 500} BDT
        </span>
      </div>

      <div className="mt-[30px]">
        <p className="text__para mt-0 font-bold text-headingColor dark:text-slate-200">Available Time Slots:</p>
        <ul className="mt-5 space-y-4">
          {timeSlots.map((slot, i) => (
            <li 
              key={i} 
              onClick={() => setSelectedSlot(slot)}
              className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all border-2 ${
                selectedSlot === slot 
                  ? 'border-primaryColor bg-primaryColor/5 scale-[1.02]' 
                  : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-700/50'
              }`}
            >
              <p className="text-[15px] font-semibold text-textColor dark:text-slate-400">{slot.day}</p>
              <p className="text-[15px] font-bold text-headingColor dark:text-slate-200">
                {slot.startingTime} - {slot.endingTime}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <button 
        onClick={handleBooking}
        disabled={loading}
        className="btn btn-primary w-full mt-10 rounded-2xl py-4 shadow-xl active:scale-95 transition-transform flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? <Loader2 className="animate-spin" size={20} /> : null}
        {loading ? 'Processing...' : 'Book Appointment Now'}
      </button>
      
      <p className="text-center text-xs mt-4 text-textColor dark:text-slate-500 opacity-60 italic">
        * Select a time slot above to enable booking
      </p>
    </div>
  );
};

export default SidePanel;
