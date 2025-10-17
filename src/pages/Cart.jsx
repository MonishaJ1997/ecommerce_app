import React from "react";
import { useSelector, useDispatch } from "react-redux";
import CartItem from "../components/CartItem";
import { clearCart } from "../redux/cartSlice";
import { Link, useNavigate } from "react-router-dom";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // ✅ for navigation
  const cartItems = useSelector((state) => state.cart.items);

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    navigate("/checkout"); // navigate to Checkout page
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6">
        <h1 className="text-3xl font-bold mb-6 text-center text-[#f47c26]">
          Your Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center">
            <p className="text-gray-600 mb-6">Your cart is currently empty.</p>
            <Link
              to="/"
              className="bg-[#f47c26] text-white px-6 py-2 rounded-md font-semibold hover:bg-[#ff8b3a] transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center mt-10 border-t pt-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                Total: ₹{totalPrice.toFixed(2)}
              </h2>

              <div className="flex gap-4 mt-4 md:mt-0">
                <button
                  onClick={() => dispatch(clearCart())}
                  className="bg-gray-300 text-gray-700 px-5 py-2 rounded-md font-semibold hover:bg-gray-400 transition"
                >
                  Clear Cart
                </button>

                <button
                  onClick={handleCheckout} // ✅ navigate to checkout
                  className="bg-[#f47c26] text-white px-6 py-2 rounded-md font-semibold hover:bg-[#ff8b3a] transition"
                >
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
