import React from 'react';
import { Star, ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const DoctorCard = ({ doctor }) => {
  const { name, averageRating, totalRating, photo, specialization, totalPatients, hospital, bio } = doctor;

  return (
    <div className="p-3 lg:p-5 glass-card dark:bg-slate-800/50 dark:border-slate-700 hover:shadow-2xl hover:-translate-y-2 transition-all group">
      <div className="relative overflow-hidden rounded-xl bg-gray-100 dark:bg-slate-700 aspect-[4/3] mb-5">
        <div className="w-full h-full bg-medical-gradient opacity-20 group-hover:opacity-40 transition-opacity"></div>
        {photo ? (
          <img src={photo} className="w-full h-full object-cover absolute inset-0" alt={name} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-primaryColor dark:text-primaryColor opacity-40">
             <span className="text-4xl font-bold">{specialization?.charAt(0) || 'D'}</span>
          </div>
        )}
      </div>

      <h2 className="text-[18px] leading-[30px] lg:text-[26px] lg:leading-9 text-headingColor dark:text-slate-100 font-[700] mt-3 lg:mt-5 group-hover:text-primaryColor transition-colors">
        {name}
      </h2>
      
      {bio && (
        <p className="text-xs text-textColor dark:text-slate-400 mt-2 line-clamp-1 italic">
          {bio}
        </p>
      )}

      <div className="mt-2 lg:mt-4 flex items-center justify-between">
        <span className="bg-[#CCF0F3] dark:bg-irisBlueColor/10 text-irisBlueColor py-1 px-2 lg:py-2 lg:px-6 text-[12px] leading-4 lg:text-[16px] lg:leading-7 font-bold rounded">
          {specialization}
        </span>
        <div className="flex items-center gap-[6px]">
          <span className="flex items-center gap-[6px] text-[14px] leading-6 lg:text-[16px] lg:leading-7 font-semibold text-headingColor dark:text-slate-200">
            <Star className="text-yellowColor fill-yellowColor" size={16} /> {averageRating || 0}
          </span>
          <span className="text-[14px] leading-6 lg:text-[16px] lg:leading-7 font-[400] text-textColor dark:text-slate-400">
            ({totalRating})
          </span>
        </div>
      </div>

      <div className="mt-[18px] lg:mt-5 flex items-center justify-between">
        <div>
          <h3 className="text-[16px] leading-7 lg:text-[18px] lg:leading-[30px] font-semibold text-headingColor dark:text-slate-200">
            +{totalPatients || 0} patients
          </h3>
          <p className="text-[14px] leading-6 font-[400] text-textColor dark:text-slate-400 flex items-center gap-1">
            <MapPin size={12} /> At {hospital || 'Not Specified'}
          </p>
        </div>

        <Link
          to={`/doctors/${doctor._id}`}
          className="w-[44px] h-[44px] rounded-full border border-solid border-[#181A1E] dark:border-slate-500 flex items-center justify-center group hover:bg-primaryColor hover:border-none hover:rotate-45 transition-all"
        >
          <ArrowRight className="group-hover:text-white dark:text-slate-300" />
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;
