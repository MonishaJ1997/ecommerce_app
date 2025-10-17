import axios from "axios";

export const getProducts = async () => {
  try {
    const { data } = await axios.get("https://fakestoreapi.com/products");
    return data;
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
};
