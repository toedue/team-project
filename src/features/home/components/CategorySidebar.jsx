import React from "react";
import {
  Laptop,
  Smartphone,
  Shirt,
  Home,
  Gamepad2,
  Watch,
  Zap,
  Gem,
} from "lucide-react";

const CATEGORIES = [
  { name: "Flash Deals", icon: <Zap size={20} />, color: "text-orange-500" },
  { name: "Electronics", icon: <Laptop size={20} /> },
  { name: "Phones", icon: <Smartphone size={20} /> },
  { name: "Fashion", icon: <Shirt size={20} /> },
  { name: "Home", icon: <Home size={20} /> },
  { name: "Gaming", icon: <Gamepad2 size={20} /> },
  { name: "Watches", icon: <Watch size={20} /> },
  { name: "Luxury", icon: <Gem size={20} /> },
];

export const CategorySidebar = () => {
  return (
    <div className="w-full bg-white border-b border-gray-100 sticky top-[64px] z-40">
      <div className="max-w-[1400px] mx-auto px-4 overflow-x-auto no-scrollbar">
        <div className="flex items-center justify-between py-4 min-w-max gap-8">
          {CATEGORIES.map((cat, index) => (
            <button
              key={index}
              className="flex flex-col items-center gap-2 group transition-all"
            >
              <div
                className={`p-3 rounded-2xl bg-gray-50 group-hover:bg-brand-primary group-hover:text-white transition-all ${cat.color || "text-gray-600"}`}
              >
                {cat.icon}
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 group-hover:text-brand-primary">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
