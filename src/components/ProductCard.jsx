import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        className="h-48 object-contain mx-auto"
      />
      <h3 className="text-lg font-semibold mt-2 truncate">{product.title}</h3>
      <p className="text-gray-700 mt-1">₹{product.price}</p>
      <div className="flex justify-between items-center mt-auto pt-3">
        <Link to={`/product/${product.id}`} className="text-blue-500 hover:underline">
          View
        </Link>
        <button
          onClick={() => dispatch(addToCart(product))}
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
