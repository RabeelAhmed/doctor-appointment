import { useState, useEffect } from 'react';
import DoctorCard from '../../components/DoctorCard';
import { Search, Loader2 } from 'lucide-react';
import useFetchData from '../../hooks/useFetchData';
import { BASE_URL } from '../../config';

const Doctors = () => {
  const [query, setQuery] = useState('');
  const [debounceQuery, setDebounceQuery] = useState('');

  const handleSearch = () => {
    setDebounceQuery(query.trim());
  };

  const { data: doctors, loading, error } = useFetchData(`${BASE_URL}/doctors?query=${debounceQuery}`);

  return (
    <>
      <section className="bg-slate-50/50 dark:bg-slate-900/50 py-16">
        <div className="container text-center">
          <h2 className="heading text-[44px] mb-8 dark:text-slate-100">Find a Doctor</h2>
          <div className="max-w-[570px] mt-[30px] mx-auto bg-white/60 dark:bg-slate-800/60 backdrop-blur-md rounded-2xl flex items-center justify-between border border-gray-100 dark:border-slate-700 shadow-xl p-2 focus-within:ring-2 focus-within:ring-primaryColor transition-all">
            <input
              type="search"
              className="py-4 pl-4 pr-2 bg-transparent w-full focus:outline-none cursor-pointer placeholder:text-textColor/50 dark:placeholder:text-slate-500 font-medium dark:text-slate-100"
              placeholder="Search doctor by name or specialization"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button 
              onClick={handleSearch}
              className="btn btn-primary rounded-xl flex items-center gap-2 px-6"
            >
              <Search size={20} />
              Search
            </button>
          </div>
        </div>
      </section>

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

          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 animate-in fade-in duration-500">
              {doctors.map((doctor) => (
                <DoctorCard key={doctor._id} doctor={doctor} />
              ))}
            </div>
          )}

          {!loading && !error && doctors.length === 0 && (
            <div className="text-center py-20">
              <h3 className="text-textColor dark:text-slate-400 text-xl font-medium">No doctors found for "{debounceQuery}"</h3>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Doctors;
