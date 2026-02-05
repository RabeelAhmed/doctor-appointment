import React from 'react';
import { formatDate } from '../../utils/formatDate';

const DoctorAbout = ({ name, about, qualifications, experiences }) => {
  return (
    <div className="animate-in fade-in duration-500">
      <div>
        <h3 className="text-[20px] leading-[30px] text-headingColor dark:text-slate-100 font-semibold flex items-center gap-2">
          About <span className="text-primaryColor font-bold text-2xl">{name}</span>
        </h3>
        <p className="text__para mt-4 text-justify leading-8 dark:text-slate-400">
          {about || "No bio available for this doctor yet. They are dedicated to Providing excellent healthcare services."}
        </p>
      </div>

      {qualifications?.length > 0 && (
        <div className="mt-12">
          <h3 className="text-[20px] leading-[30px] text-headingColor dark:text-slate-100 font-semibold">Education</h3>
          <ul className="pt-4 md:p-5 space-y-6">
            {qualifications?.map((item, index) => (
              <li key={index} className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 glass-card p-6 border-l-4 border-yellowColor dark:bg-slate-800/50">
                <div>
                  <span className="text-irisBlueColor dark:text-irisBlueColor text-[15px] font-bold">
                    {formatDate(item.startingDate)} - {formatDate(item.endingDate)}
                  </span>
                  <p className="text-[16px] font-semibold text-headingColor dark:text-slate-200 mt-1">{item.degree}</p>
                </div>
                <p className="text-[14px] font-medium text-textColor dark:text-slate-400 italic">{item.university}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {experiences?.length > 0 && (
        <div className="mt-12">
          <h3 className="text-[20px] leading-[30px] text-headingColor dark:text-slate-100 font-semibold">Experience</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
             {experiences?.map((item, index) => (
               <li key={index} className="p-6 rounded-2xl bg-[#fff9ea] dark:bg-yellow-500/5 border border-yellowColor/10 shadow-sm">
                  <span className="text-yellowColor text-[15px] font-bold">
                    {formatDate(item.startingDate)} - {formatDate(item.endingDate)}
                  </span>
                  <p className="text-[16px] font-bold text-headingColor dark:text-slate-200 mt-2">{item.position}</p>
                  <p className="text-[14px] font-medium text-textColor dark:text-slate-400 italic mt-1">{item.hospital}</p>
               </li>
             ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DoctorAbout;
