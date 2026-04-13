import React from 'react';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from '../products/components/ProductCard';
import { ArrowRight } from 'lucide-react';

export const HomePage = () => {
  return (
    <div className="bg-[#F9F9F9] min-h-screen pb-20">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* 1. Main Hero Section (Image 4) */}
        <div className="pt-6">
           <HeroBanner />
        </div>

        {/* 2. Personalized Recommendation Bar (Image 1) */}
        <section className="mt-10 bg-white rounded-3xl p-4 shadow-sm flex items-center justify-between overflow-x-auto no-scrollbar gap-8 border border-gray-100">
           <div className="flex items-center gap-4 min-w-max">
              <img src="https://i.pravatar.cc/150?u=melese" className="w-12 h-12 rounded-full border-2 border-white shadow-md" alt="User" />
              <div>
                <p className="text-sm font-bold text-gray-800">Hi Melese, here are our picks for you!</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-tighter">Personalized just now</p>
              </div>
           </div>
           {/* Mini Recommendation Items */}
           <div className="flex gap-10 min-w-max pr-4">
              {['Electronics', 'Home & Kitchen', 'Fashion'].map((item) => (
                <div key={item} className="flex items-center gap-3 cursor-pointer hover:opacity-70 transition-opacity">
                   <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-xs">📦</div>
                   <span className="text-xs font-bold text-gray-600">{item}</span>
                </div>
              ))}
           </div>
        </section>

        {/* 3. Shop by Categories (Image 1 & 4) */}
        <section className="mt-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight">Shop by Categories</h2>
            <button className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-black">
              All categories <ArrowRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {['Beauty picks', 'Computers', 'Video Games', 'Toys'].map((cat) => (
               <div key={cat} className="bg-[#EDEDED] rounded-2xl h-48 p-6 flex flex-col justify-end group cursor-pointer overflow-hidden relative">
                  <div className="absolute top-4 right-4 bg-white/50 backdrop-blur-md rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight size={14} />
                  </div>
                  <span className="relative z-10 font-bold text-gray-700">{cat}</span>
               </div>
             ))}
          </div>
        </section>

        {/* 4. Product Feed (Last Viewed / Top Sellers) */}
        <section className="mt-16">
          <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight mb-8">Top Sellers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <ProductCard key={i} />
            ))}
          </div>
        </section>

        {/* 5. Style Banners (Image 4 bottom) */}
        <div className="grid md:grid-cols-2 gap-6 mt-16">
           <div className="bg-[#EEE] rounded-3xl p-10 h-64 flex flex-col justify-center">
              <h3 className="text-2xl font-black text-gray-800 italic">Comfy style for her.</h3>
              <button className="mt-4 text-xs font-bold underline underline-offset-4 tracking-widest">EXPLORE {'>'}</button>
           </div>
           <div className="bg-[#222] text-white rounded-3xl p-10 h-64 flex flex-col justify-center">
              <h3 className="text-2xl font-black italic">Comfy style for him.</h3>
              <button className="mt-4 text-xs font-bold underline underline-offset-4 tracking-widest">EXPLORE {'>'}</button>
           </div>
        </div>

      </div>
    </div>
  );
};