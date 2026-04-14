import React from "react";
import { ShoppingCart, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  // We use the product ID if it exists, otherwise default to '1' for testing
  const productId = product?.id || "1";

  const handleNavigation = () => {
    navigate(`/product/${productId}`);
  };

  return (
    <div
      onClick={handleNavigation}
      className="group bg-white rounded-3xl p-2 transition-all hover:shadow-xl border border-transparent hover:border-gray-100 cursor-pointer"
    >
      {/* Container for Image with Gray Background */}
      <div className="relative aspect-square bg-[#F3F3F3] rounded-[24px] overflow-hidden flex items-center justify-center">
        <img
          src={
            product?.image ||
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500"
          }
          alt={product?.name || "Product"}
          className="w-[80%] h-[80%] object-contain group-hover:scale-110 transition-transform duration-500"
        />

        {/* Hover "Quick Buy" Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <button
            onClick={(e) => {
              e.stopPropagation(); // Prevents double-triggering the parent div's onClick
              handleNavigation();
            }}
            className="w-full bg-black text-white py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
          >
            <ShoppingCart size={14} /> Shop Now
          </button>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-xs font-bold text-gray-800 line-clamp-1">
          {product?.name || "Product Name Here"}
        </h3>

        <div className="flex items-center gap-1 my-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              size={10}
              className={
                s <= (product?.rating || 4)
                  ? "fill-orange-400 text-orange-400"
                  : "fill-gray-200 text-gray-200"
              }
            />
          ))}
          <span className="text-[10px] text-gray-400">(200+ shopped)</span>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-sm font-black text-gray-900">
            ${product?.price || "33.00"}
          </span>
          {product?.oldPrice && (
            <span className="text-[10px] text-gray-400 line-through">
              ${product.oldPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
