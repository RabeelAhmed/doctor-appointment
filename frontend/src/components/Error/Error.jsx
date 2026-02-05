import React from 'react';
import { AlertCircle } from 'lucide-react';

const Error = ({ errMessage }) => {
  return (
    <div className="flex items-center justify-center w-full h-full py-20">
      <div className="bg-red-50 p-6 rounded-2xl border border-red-100 flex items-center gap-4">
        <AlertCircle className="text-red-500" size={24} />
        <h3 className="text-red-800 text-lg font-bold">{errMessage}</h3>
      </div>
    </div>
  );
};

export default Error;
