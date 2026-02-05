import React from 'react';
import { Loader2 } from 'lucide-react';

const Loading = () => {
  return (
    <div className="flex items-center justify-center w-full h-full py-20">
      <Loader2 className="animate-spin text-primaryColor" size={40} />
    </div>
  );
};

export default Loading;
