import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { motion } from "framer-motion";

function Menu() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/foods")
      .then((res) => setFoods(res.data))
      .catch((err) => console.log(err));
  }, []);

  const addToCart = async (foodItemId) => {
    await api.post(`/cart/add?userId=1&foodItemId=${foodItemId}&quantity=1`);
    alert("Added to cart");
  };

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase()) ||
    food.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white px-10 py-10">
      <h1 className="text-5xl font-extrabold mb-6 text-red-600">
        Food Menu
      </h1>

      <input
        type="text"
        placeholder="Search pizza, burger, biryani..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-xl mb-10 px-5 py-3 rounded-xl bg-zinc-900 text-white border border-zinc-700 outline-none"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredFoods.map((food) => (
          <motion.div
            key={food.id}
            whileHover={{ scale: 1.05 }}
            className="bg-zinc-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-red-700/40"
          >
            <div className="h-44 bg-gradient-to-br from-red-900 via-black to-zinc-900 flex items-center justify-center text-7xl">
              {food.category?.toLowerCase().includes("pizza")
                ? "🍕"
                : food.category?.toLowerCase().includes("burger")
                ? "🍔"
                : food.category?.toLowerCase().includes("biryani")
                ? "🍛"
                : food.category?.toLowerCase().includes("sushi")
                ? "🍣"
                : "🍽️"}
            </div>

            <div className="p-5">
              <h2 className="text-2xl font-bold">{food.name}</h2>
              <p className="text-gray-400">{food.description}</p>
              <p className="text-red-400 font-semibold mt-3">₹{food.price}</p>

              <button
                onClick={() => addToCart(food.id)}
                className="mt-4 w-full bg-red-600 py-2 rounded-xl hover:bg-red-700"
              >
                Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Menu;