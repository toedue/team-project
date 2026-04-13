import React from "react";

export const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 mt-20">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-16">
        <div>
          <h2 className="text-xl font-black mb-6">
            E-<span className="text-red-500">Shop</span>
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Receive an exclusive 20% discount code when you signup.
          </p>
          <div className="mt-6 flex border-b border-gray-700 pb-2">
            <input
              type="text"
              placeholder="Enter your email"
              className="bg-transparent outline-none flex-1 text-sm"
            />
            <button className="text-xs font-bold uppercase tracking-widest hover:text-gray-400">
              Subscribe
            </button>
          </div>
        </div>

        {["Company", "Customer Care", "Follow us on"].map((title) => (
          <div key={title}>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-gray-500">
              {title}
            </h4>
            <ul className="space-y-3 text-sm font-medium">
              <li className="hover:text-gray-400 cursor-pointer transition-colors">
                About us
              </li>
              <li className="hover:text-gray-400 cursor-pointer transition-colors">
                Help Center
              </li>
              <li className="hover:text-gray-400 cursor-pointer transition-colors">
                Privacy Policy
              </li>
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-[1400px] mx-auto px-6 pt-8 flex justify-between items-center text-[10px] text-gray-600 font-bold uppercase tracking-widest">
        <span>© 2026. All Rights Reserved.</span>
        <span>By Team 10</span>
      </div>
    </footer>
  );
};
