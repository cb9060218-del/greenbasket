import React from "react";
import { ShoppingCart } from "lucide-react";
import logo from "../assets/logo.png";
import { useCart } from "../context/CartContext";

export default function Header({ onOpenCart }) {
  const { getTotalItems } = useCart();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="px-4 py-4 flex items-center justify-between">
        
        {/* LEFT LOGO */}
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Green Basket"
            className="w-10 h-10 rounded-xl object-cover"
          />
          <h1 className="text-xl font-bold text-green-600">Green Basket</h1>
        </div>

        {/* CART BUTTON */}
        <button
          onClick={onOpenCart}
          className="relative p-2 hover:bg-gray-100 rounded-full"
        >
          <ShoppingCart className="w-6 h-6 text-green-600" />
          {getTotalItems() > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {getTotalItems()}
            </span>
          )}
        </button>

      </div>
    </header>
  );
}
