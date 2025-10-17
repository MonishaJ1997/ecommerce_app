// src/components/CartBadge.jsx
import React from "react";
import { useSelector } from "react-redux";
import { selectTotalQuantity } from "../redux/cartSlice";
import { Link } from "react-router-dom";

const CartBadge = () => {
  const totalQuantity = useSelector(selectTotalQuantity);

  return (
    <Link to="/cart" className="relative">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-gray-700"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.6 8H17m-10 0a1 1 0 100 2 1 1 0 000-2zm10 0a1 1 0 100 2 1 1 0 000-2z" />
      </svg>
      {totalQuantity > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
          {totalQuantity}
        </span>
      )}
    </Link>
  );
};

export default CartBadge;
