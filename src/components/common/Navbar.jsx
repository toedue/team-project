import React, { useState, useEffect } from "react";
import {
  Search,
  ShoppingCart,
  User,
  Heart,
  MapPin,
  ChevronDown,
  Headset,
} from "lucide-react";
import { useNavigate, Link, useLocation } from "react-router-dom";

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const [searchQuery, setSearchQuery] = useState(
    queryParams.get("search") || "",
  );

  // This handles the "Return to Normal" when text is deleted
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim() === "") {
      navigate("/shop", { replace: true }); // Return to normal automatically
    } else {
      navigate(`/shop?search=${encodeURIComponent(value)}`, { replace: true });
    }
  };

  // Physical button click handler
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Ensure the search bar clears if the user clicks the Logo to go Home
  useEffect(() => {
    const currentSearch =
      new URLSearchParams(location.search).get("search") || "";
    setSearchQuery(currentSearch);
  }, [location.search]);

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-[100] shadow-sm">
      {/* 1. TOP UTILITY BAR */}
      <div className="bg-[#F3F3F3] py-2 border-b border-gray-200/50 hidden md:block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
        <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 cursor-pointer hover:text-black transition-colors">
              <MapPin size={12} className="text-orange-500" />
              <span>Ethiopia</span>
            </div>
            <div className="flex items-center gap-1.5 border-l border-gray-300 pl-6 cursor-pointer">
              <span>ENG</span>
              <ChevronDown size={10} />
            </div>
          </div>
          <div className="flex items-center gap-1.5 cursor-pointer hover:text-orange-500 transition-colors">
            <Headset size={12} className="text-gray-400" />
            <span>Customer Support</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER */}
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between gap-6 md:gap-10">
        <Link
          to="/"
          className="text-2xl font-black tracking-tighter flex items-center gap-1 shrink-0"
        >
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
          <span className="hidden sm:inline">
            E-<span className="text-orange-500">Shop</span>
          </span>
        </Link>

        {/* SEARCH BAR WITH BUTTON */}
        <form
          onSubmit={handleSearchSubmit}
          className="flex-1 max-w-2xl relative group"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={handleInputChange}
            placeholder="Search items instantly..."
            className="w-full bg-[#F5F5F5] border-2 border-transparent rounded-2xl py-3 px-6 pl-12 pr-28 text-sm focus:bg-white focus:border-orange-100 transition-all outline-none"
          />
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors"
          />

          {/* THE SEARCH BUTTON (RE-ADDED) */}
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-black text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-orange-600 transition-all active:scale-95"
          >
            Search
          </button>
        </form>

        <div className="flex items-center gap-4 md:gap-7 shrink-0">
          <button
            onClick={() => navigate("/login")}
            className="flex flex-col items-center gap-1 text-gray-600 hover:text-orange-500 transition-all"
          >
            <User size={22} strokeWidth={1.5} />
            <span className="text-[9px] font-black uppercase tracking-tighter hidden md:block">
              Profile
            </span>
          </button>

          <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-orange-500 transition-all">
            <Heart size={22} strokeWidth={1.5} />
            <span className="text-[9px] font-black uppercase tracking-tighter hidden md:block">
              Wishlist
            </span>
          </button>

          <button className="relative flex flex-col items-center gap-1 text-gray-600 hover:text-orange-500 transition-all">
            <ShoppingCart size={22} strokeWidth={1.5} />
            <span className="text-[9px] font-black uppercase tracking-tighter hidden md:block">
              Cart
            </span>
            <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
