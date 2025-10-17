import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";
import { selectTotalQuantity } from "../redux/cartSlice"; // selector from cartSlice

const Navbar = () => {
  const totalQuantity = useSelector(selectTotalQuantity);

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">
        🛍️ MyShop
      </Link>

      <div className="flex space-x-6 items-center">
        <Link to="/" className="hover:text-gray-200">
          Home
        </Link>

        {/* Cart Link with Badge */}
        <Link
          to="/cart"
          className="hover:text-gray-200 relative flex items-center gap-1"
        >
          <ShoppingCart size={20} />
          Cart
          {totalQuantity > 0 && (
            <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {totalQuantity}
            </span>
          )}
        </Link>

        <Link to="/checkout" className="hover:text-gray-200">
          Checkout
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
