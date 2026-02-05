import { useState } from 'react';
import { Star, MapPin, Loader2 } from 'lucide-react';
import DoctorAbout from './DoctorAbout';
import Feedback from './Feedback';
import SidePanel from './SidePanel';
import { useParams } from 'react-router-dom';
import useFetchData from '../../hooks/useFetchData';
import { BASE_URL } from '../../config';

const DoctorDetails = () => {
  const [tab, setTab] = useState('about');
  const { id } = useParams();
  const { data: doctor, loading, error } = useFetchData(`${BASE_URL}/doctors/${id}`);

  return (
    <section className="py-20">
      <div className="container">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="animate-spin text-primaryColor" size={48} />
          </div>
        )}

        {error && (
          <div className="flex items-center justify-center py-20">
            <p className="text-red-500 font-bold text-lg">{error}</p>
          </div>
        )}

        {!loading && !error && doctor && (
          <div className="grid md:grid-cols-3 gap-[50px]">
            <div className="md:col-span-2">
              <div className="flex flex-col sm:flex-row items-center gap-8 mb-10">
                <div className="w-[200px] h-[200px] rounded-3xl overflow-hidden shadow-2xl bg-medical-gradient opacity-80 flex items-center justify-center">
                   {doctor?.photo ? (
                     <img src={doctor.photo} alt="" className="w-full h-full object-cover" />
                   ) : (
                     <span className="text-6xl text-white font-bold">DR</span>
                   )}
                </div>

                <div className="text-center sm:text-left">
                  <span className="bg-[#CCF0F3] dark:bg-irisBlueColor/10 text-irisBlueColor py-1 px-4 lg:py-2 lg:px-6 text-[12px] leading-4 lg:text-[16px] lg:leading-7 font-bold rounded">
                    {doctor?.specialization || 'Not Specified'}
                  </span>
                  <h3 className="text-headingColor dark:text-slate-100 text-[28px] leading-9 mt-4 font-bold">
                    {doctor?.name || 'Doctor Name'}
                  </h3>
                  <div className="flex items-center gap-[6px] mt-2 justify-center sm:justify-start">
                    <span className="flex items-center gap-[6px] text-[14px] leading-5 lg:text-[16px] lg:leading-7 font-semibold text-headingColor dark:text-slate-200">
                      <Star size={16} className="text-yellowColor fill-yellowColor" /> {doctor?.averageRating || 0}
                    </span>
                    <span className="text-[14px] leading-5 lg:text-[16px] lg:leading-7 font-[400] text-textColor dark:text-slate-400">
                      ({doctor?.totalRating || 0} reviews)
                    </span>
                  </div>
                  {doctor?.hospital && (
                    <p className="text__para text-[15px] leading-6 md:text-[16px] lg:max-w-[390px] mt-3 flex items-center gap-1 justify-center sm:justify-start italic opacity-80 dark:text-slate-400">
                      <MapPin size={16} /> {doctor.hospital}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-[50px] border-b border-solid border-[#0066ff34] dark:border-slate-700">
                <button
                  onClick={() => setTab('about')}
                  className={`${
                    tab === 'about' && 'border-b border-solid border-primaryColor text-primaryColor font-bold'
                  } py-2 px-5 mr-5 text-[16px] leading-7 text-headingColor dark:text-slate-300 font-semibold transition-all`}
                >
                  About
                </button>
                <button
                  onClick={() => setTab('feedback')}
                  className={`${
                    tab === 'feedback' && 'border-b border-solid border-primaryColor text-primaryColor font-bold'
                  } py-2 px-5 mr-5 text-[16px] leading-7 text-headingColor dark:text-slate-300 font-semibold transition-all`}
                >
                  Feedback
                </button>
              </div>

              <div className="mt-10">
                {tab === 'about' && <DoctorAbout name={doctor.name} about={doctor.about} qualifications={doctor.qualifications} experiences={doctor.experiences} />}
                {tab === 'feedback' && <Feedback reviews={doctor.reviews} totalRating={doctor.totalRating} />}
              </div>
            </div>

            <div>
              <SidePanel doctorId={doctor._id} ticketPrice={doctor.ticketPrice} timeSlots={doctor.timeSlots} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DoctorDetails;
