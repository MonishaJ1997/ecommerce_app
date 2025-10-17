import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";

const Checkout = () => {
  const [form, setForm] = useState({ name: "", address: "", email: "" });
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const validate = () => {
    const newErr = {};
    if (!form.name) newErr.name = "Name is required";
    if (!form.address) newErr.address = "Address is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) newErr.email = "Invalid email";
    setErrors(newErr);
    return Object.keys(newErr).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Clear cart
      dispatch(clearCart());

      // Show success message
      setSuccessMsg(
        `Thank you, ${form.name}! Your order of ₹${totalPrice.toFixed(
          2
        )} has been placed successfully.`
      );

      // Reset form
      setForm({ name: "", address: "", email: "" });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Checkout</h2>

      {successMsg && (
        <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border p-2 rounded"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

        <input
          type="text"
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full border p-2 rounded"
        />
        {errors.address && (
          <p className="text-red-500 text-sm">{errors.address}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border p-2 rounded"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <button className="w-full bg-green-500 text-white p-2 rounded">
          Confirm Order
        </button>
      </form>
    </div>
  );
};

export default Checkout;
