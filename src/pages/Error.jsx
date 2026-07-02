import React, { useEffect } from 'react';
import { toast } from 'react-hot-toast';

const Error = () => {
  useEffect(() => {
    toast.error("Page not found");
  }, []);

  return (
    <div className="w-full h-screen flex justify-center items-center bg-richblack-900 overflow-hidden px-4">
      <h1 className="text-2xl sm:text-3xl md:text-4xl text-richblack-50 text-center">
        Error - 404 Not Found
      </h1>
    </div>
  );
};

export default Error;

