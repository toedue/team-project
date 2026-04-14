import React, { useState } from "react";
import {
  ShoppingCart,
  Heart,
  Star,
  ShieldCheck,
  Truck,
  RefreshCcw,
  ChevronRight,
} from "lucide-react";

export const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-[#F9F9F9] py-4">
        <div className="max-w-[1400px] mx-auto px-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
          <span className="hover:text-black cursor-pointer">Home</span>
          <ChevronRight size={10} />
          <span className="hover:text-black cursor-pointer">Electronics</span>
          <ChevronRight size={10} />
          <span className="text-orange-500">Wireless Headphones</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">
          {/* LEFT: IMAGE SECTION */}
          <div className="space-y-6">
            <div className="aspect-square bg-[#F3F3F3] rounded-[40px] flex items-center justify-center overflow-hidden group border border-gray-100">
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000"
                alt="Product"
                className="w-[75%] h-[75%] object-contain group-hover:scale-110 transition-transform duration-700 ease-out drop-shadow-2xl"
              />
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-2xl cursor-pointer transition-all border-2 ${i === 1 ? "border-orange-500 bg-white" : "border-transparent bg-[#F3F3F3] hover:bg-gray-200"}`}
                >
                  {/* Mini images would go here */}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: CONTENT SECTION */}
          <div className="flex flex-col justify-center">
            <span className="text-orange-600 text-[11px] font-black uppercase tracking-[0.3em] mb-4">
              Premium Collection
            </span>

            <h1 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter leading-[0.95] mb-6">
              Cloud-X Wireless <br />{" "}
              <span className="text-gray-300">Gaming Pro</span>
            </h1>

            <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-100">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={16}
                    className="fill-orange-500 text-orange-500"
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                (128 Verified Reviews)
              </span>
            </div>

            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-5xl font-black text-gray-900 tracking-tighter">
                $33.00
              </span>
              <span className="text-xl font-bold text-gray-300 line-through">
                $71.34
              </span>
              <div className="bg-orange-100 text-orange-600 text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Save 55%
              </div>
            </div>

            <p className="text-gray-500 font-medium leading-relaxed mb-10 max-w-md">
              Engineered with precision. The Cloud-X delivers crystal clear
              audio with 40-hour battery life and memory foam comfort. Perfect
              for long sessions.
            </p>

            {/* Actions Area */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center bg-[#F3F3F3] rounded-2xl p-1.5 border border-gray-100">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center font-bold hover:bg-white rounded-xl transition-all"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-black text-sm">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center font-bold hover:bg-white rounded-xl transition-all"
                  >
                    +
                  </button>
                </div>

                <button className="flex-1 bg-black text-white py-5 px-8 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-gray-800 transition-all shadow-xl shadow-black/10 active:scale-95">
                  <ShoppingCart size={18} /> Add to Cart
                </button>

                <button className="p-5 bg-[#F3F3F3] rounded-2xl hover:text-red-500 hover:bg-red-50 transition-all border border-gray-100 group">
                  <Heart size={20} className="group-active:fill-red-500" />
                </button>
              </div>
            </div>

            {/* Delivery Features (Soft UI Cards) */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 border-t border-gray-100">
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-gray-50 rounded-xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <Truck size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-gray-900">
                    Free Shipping
                  </span>
                  <span className="text-[9px] font-bold text-gray-400">
                    Orders over $50
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-gray-50 rounded-xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <RefreshCcw size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-gray-900">
                    30 Day Return
                  </span>
                  <span className="text-[9px] font-bold text-gray-400">
                    Hassle free
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-gray-50 rounded-xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <ShieldCheck size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-gray-900">
                    Secure Policy
                  </span>
                  <span className="text-[9px] font-bold text-gray-400">
                    100% Guaranteed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
