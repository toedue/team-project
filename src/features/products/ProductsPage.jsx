import React, { useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { products } from "../../data/products";
import { ProductCard } from "./components/ProductCard";
import { RotateCcw, X } from "lucide-react";

export const ProductsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [priceRange, setPriceRange] = useState(1000);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const queryParams = new URLSearchParams(location.search);
  const searchTerm = queryParams.get("search")?.toLowerCase() || "";

  // RETURN TO NORMAL FUNCTION
  const handleReset = () => {
    setPriceRange(1000);
    setSelectedCategory("All");
    navigate("/shop"); // This wipes the URL clean
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm);
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesPrice = product.price <= priceRange;
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchTerm, selectedCategory, priceRange]);

  const isFiltered =
    searchTerm || selectedCategory !== "All" || priceRange < 1000;

  return (
    <div className="bg-[#F9F9F9] min-h-screen pb-20 pt-10">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* TOP STATUS BAR */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-black uppercase tracking-tighter">
                {searchTerm ? `Searching: ${searchTerm}` : "Shop All"}
              </h1>
              {searchTerm && (
                <button
                  onClick={() => navigate("/shop")}
                  className="p-1 bg-gray-200 rounded-full hover:bg-red-100 hover:text-red-500 transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            <p className="text-gray-400 text-xs font-bold uppercase mt-2 tracking-widest">
              Showing {filteredProducts.length} premium results
            </p>
          </div>

          {isFiltered && (
            <button
              onClick={handleReset}
              className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-orange-600 transition-all shadow-lg shadow-black/10"
            >
              <RotateCcw size={14} /> Return to Normal
            </button>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 space-y-10">
            <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6 px-2">
                Categories
              </h3>
              <div className="space-y-1">
                {["All", "Electronics", "Computers", "Accessories"].map(
                  (cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-5 py-3.5 rounded-2xl text-xs font-bold transition-all ${selectedCategory === cat ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "text-gray-500 hover:bg-gray-50"}`}
                    >
                      {cat}
                    </button>
                  ),
                )}
              </div>

              <div className="mt-10 pt-10 border-t border-gray-100 px-2">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                    Max Price
                  </h3>
                  <span className="text-xs font-black text-gray-900">
                    ${priceRange}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-orange-500 h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-[40px] p-24 text-center border-2 border-dashed border-gray-100 flex flex-col items-center">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-200 mb-6">
                  <Search size={40} />
                </div>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">
                  We couldn't find any matches
                </p>
                <button
                  onClick={handleReset}
                  className="mt-6 bg-black text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest"
                >
                  Show All Products
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
