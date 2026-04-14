import React from "react";

export const HeroBanner = () => {
  return (
    <div className="relative bg-[#EEE] rounded-[40px] h-[450px] md:h-[550px] flex items-center px-8 md:px-20 overflow-hidden group">
      {/* 1. Text Content - Left Side */}
      <div className="max-w-xl z-10">
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-[1.1] uppercase tracking-tighter">
          Shop Computers & <br />
          <span className="text-gray-400">Accessories.</span>
        </h1>
        <p className="mt-6 text-gray-500 font-medium text-sm md:text-base max-w-sm">
          Shop laptops, desktops, headsets, mouses, and much more. Click below
          to taste the possibilities.
        </p>

        <div className="mt-10 flex items-center gap-4">
          <button className="bg-black text-white px-10 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-gray-800 transition-all active:scale-95 shadow-lg shadow-black/10">
            View more
          </button>
        </div>
      </div>

      {/* 2. Floating Product Image - Right Side (Matching Image 4) */}
      <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 w-[55%] hidden md:block select-none pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000"
          alt="Featured Headphones"
          className="w-full h-full object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)] group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Floating Price Tag (Like in the Figma) */}
        <div className="absolute top-[20%] left-[10%] bg-white/80 backdrop-blur-md p-4 rounded-3xl shadow-xl border border-white/50 animate-bounce-slow">
          <p className="text-[10px] font-bold text-gray-400 uppercase">
            Wireless
          </p>
          <p className="text-lg font-black text-gray-900">$33.00</p>
        </div>
      </div>

      {/* 3. Subtle Background Text (A common Pro design trick) */}
      <div className="absolute bottom-[-10%] left-10 text-[120px] font-black text-black/5 select-none uppercase tracking-tighter">
        TRENDING
      </div>
    </div>
  );
};
