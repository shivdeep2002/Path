import React from 'react';

const YearWiseSuccess = () => {
  return (
    <div className="bg-[#fcfdff] m-0 py-8 px-4 md:px-6 font-sans flex flex-col items-center">
      
      {/* 1. Header Area */}
      <div className="text-center max-w-2xl mb-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#111625] mb-2">
          Year-wise CGPSC Success
        </h2>
        <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
          Each academic year adds to PATH's growing legacy of CGPSC results, demonstrating consistency, stability, and academic seriousness.
        </p>
      </div>

      {/* 2. Main Visual Container Box (Table Removed) */}
      <div className="w-full max-w-4xl">
        
        {/* Core Infographic Image - Capped Height & Width */}
        <div className="w-full  flex justify-center">
          <img 
            src="/images/cgpsc-success-banner.png" 
            alt="UPSC, DC, DSP Toppers Infographic and Success Journey" 
            className="w-full max-h-[350px] md:max-h-[380px]  overflow-hidden rounded-lg object-contain block mx-auto "
          />
        </div>

      </div>

      {/* 3. Bottom Action Button */}
      <div className="mt-6 text-center space-y-2">
        <p className="text-xs font-medium text-slate-400">View verified year-wise results here:</p>
        <button className="bg-[#00aeff] hover:bg-[#009be6] text-white px-5 py-2 rounded-lg font-bold flex items-center space-x-2 shadow-sm transition-all duration-300 hover:shadow-md active:scale-95 mx-auto text-xs">
          <span>View All Results</span>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>

    </div>
  );
};

export default YearWiseSuccess;