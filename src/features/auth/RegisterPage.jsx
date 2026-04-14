import React from "react";
import { Link } from "react-router-dom";
import { User, Mail, Lock, ArrowRight } from "lucide-react";

export const RegisterPage = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#F9F9F9] px-6 py-20">
      <div className="w-full max-w-md bg-white rounded-[40px] p-10 shadow-xl shadow-black/5 border border-gray-100">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black uppercase tracking-tighter">
            Create Account
          </h2>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-2">
            Join the E-Shop community
          </p>
        </div>

        <form className="space-y-4">
          <div className="relative">
            <User
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 px-12 text-sm focus:bg-white focus:border-orange-100 transition-all outline-none font-bold"
            />
          </div>
          <div className="relative">
            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 px-12 text-sm focus:bg-white focus:border-orange-100 transition-all outline-none font-bold"
            />
          </div>
          <div className="relative">
            <Lock
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 px-12 text-sm focus:bg-white focus:border-orange-100 transition-all outline-none font-bold"
            />
          </div>

          <button className="w-full bg-black text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-orange-600 transition-all shadow-lg shadow-black/10 mt-6">
            Sign Up <ArrowRight size={14} />
          </button>
        </form>

        <p className="text-center mt-8 text-xs font-bold text-gray-400 uppercase tracking-widest">
          Already have an account?{" "}
          <Link to="/login" className="text-orange-500 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};
