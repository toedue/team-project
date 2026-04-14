import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight } from "lucide-react";

export const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Later we will add real logic here
    navigate("/");
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-[#F9F9F9] px-6 py-12">
      <div className="max-w-md w-full bg-white rounded-[40px] p-10 md:p-14 shadow-premium border border-gray-100">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex w-14 h-14 bg-orange-50 rounded-2xl items-center justify-center text-orange-500 mb-6">
            <Lock size={28} />
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tighter text-gray-900">
            Welcome back
          </h2>
          <p className="text-gray-400 text-sm font-bold mt-2">
            Sign in to continue shopping
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="relative group">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4 mb-2 block">
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors"
                size={18}
              />
              <input
                type="email"
                placeholder="name@example.com"
                className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-100 focus:bg-white rounded-2xl py-4 pl-14 pr-6 text-sm outline-none transition-all"
                required
              />
            </div>
          </div>

          <div className="relative group">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4 mb-2 block">
              Password
            </label>
            <div className="relative">
              <Lock
                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors"
                size={18}
              />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-100 focus:bg-white rounded-2xl py-4 pl-14 pr-6 text-sm outline-none transition-all"
                required
              />
            </div>
          </div>

          <div className="text-right">
            <button
              type="button"
              className="text-[10px] font-black uppercase tracking-widest text-orange-600 hover:text-orange-700"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-gray-800 transition-all active:scale-95 shadow-xl shadow-black/10 mt-4"
          >
            Sign In <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-center mt-10 text-xs font-bold text-gray-400">
          New to E-Shop?{" "}
          <Link to="/register" className="text-orange-600 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};
