// src/pages/ProductDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const ProductDetail = () => {
  const { id } = useParams(); // Get product ID from URL
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch product details from API or state
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p className="text-center py-10">Loading product...</p>;
  if (!product) return <p className="text-center py-10">Product not found.</p>;

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6 flex justify-center items-center">
      <div className="bg-white shadow-lg rounded-xl max-w-4xl w-full flex flex-col md:flex-row overflow-hidden">
        {/* Left: Product Image */}
        <div className="md:w-1/2 flex justify-center items-center p-6 bg-gray-50">
          <img
            src={product.image}
            alt={product.title}
            className="w-64 h-64 object-contain rounded-lg"
          />
        </div>

        {/* Right: Product Details */}
        <div className="md:w-1/2 p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
            <p className="text-gray-600 mb-4">{product.category}</p>
            <p className="text-gray-700 mb-6">{product.description}</p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-semibold text-[#f47c26]">
              ₹{product.price}
            </h3>
            <button
              onClick={() => dispatch(addToCart(product))}
              className="bg-[#f47c26] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#ff8b3a] transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
