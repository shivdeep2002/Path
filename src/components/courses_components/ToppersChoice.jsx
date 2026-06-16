import React from 'react';

const ToppersChoice = () => {
  // Toppers Cards Data based on image
  const toppersData = [
    {
      id: 1,
      tag: "Toppers' Choice For UPSC",
      thumbnail: "/images/upsc-topper-thumb.png", // Aapka actual thumbnail path
      quote: '"The mentoring program was the turning point in my UPSC preparation journey..." - AIR Rank Holder',
    },
    {
      id: 2,
      tag: "Toppers' Choice For CGPSC",
      thumbnail: "/images/cgpsc-topper-thumb.png", // Aapka actual thumbnail path
      quote: '"Path IAS Academy\'s focus on Chhattisgarh specific subjects is unparalleled..." - CGPSC Rank 1',
    }
  ];

  return (
    <div className="bg-[#f2f5fa] m-0 py-16 px-4 md:px-6 font-sans flex flex-col items-center">
      
      {/* 1. Section Header Block */}
      <div className="text-center max-w-2xl mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a1c32] mb-3 tracking-tight">
          Toppers' Choice
        </h2>
        <p className="text-sm md:text-base text-[#555a6d] leading-relaxed">
          Hear from those who navigated the path successfully with our guidance.
        </p>
      </div>

      {/* 2. Responsive Grid Container */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">
        {toppersData.map((card) => (
          <div 
            key={card.id} 
            className="bg-white border border-gray-100 rounded-[20px] p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-300"
          >
            {/* Card Content Top */}
            <div>
              {/* Badge Header with Medal Icon Mock */}
              <div className="flex items-center space-x-2 text-[#b07d2b] font-bold text-base md:text-17px mb-4">
                <span className="text-lg">🏅</span>
                <h3 className="text-[#1a1c32] tracking-wide font-bold">
                  {card.tag}
                </h3>
              </div>

              {/* Video Player Wrapper */}
              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900 group cursor-pointer">
                {/* Thumbnail Image */}
                <img 
                  src={card.thumbnail} 
                  alt={card.tag} 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" 
                />

                {/* Dark Overlay on Hover */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />

              </div>
            </div>

            {/* Bottom Quote Text Area */}
            <div className="mt-5 border-t border-slate-50 pt-4">
              <p className="text-[12px] md:text-[13px] text-slate-500 italic font-medium leading-relaxed">
                {card.quote}
              </p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default ToppersChoice;