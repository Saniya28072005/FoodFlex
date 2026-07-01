import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axiosConfig";
import { motion } from "framer-motion";

function RestaurantMenu() {

  const { id } = useParams();

  const [foods, setFoods] = useState([]);

  useEffect(() => {

    api.get(`/foods/restaurant/${id}`)
      .then((res) => setFoods(res.data))
      .catch((err) => console.log(err));

  }, [id]);

  const addToCart = async (foodItemId) => {

    try {

      await api.post(
        `/cart/add?userId=1&foodItemId=${foodItemId}&quantity=1`
      );

      alert("Added to cart");

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="min-h-screen bg-black text-white px-10 py-10">

      <h1 className="text-4xl font-bold mb-8">
        Restaurant Menu
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {foods.map((food) => (

          <motion.div
            key={food.id}
            whileHover={{ scale: 1.05 }}
            className="bg-zinc-900 rounded-2xl overflow-hidden shadow-lg"
          >

            <div className="relative h-48 bg-gradient-to-br from-red-900 via-black to-zinc-900 flex items-center justify-center overflow-hidden">
  <div className="absolute w-32 h-32 bg-red-600 rounded-full blur-3xl opacity-40"></div>

  <motion.div
    animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
    transition={{ duration: 3, repeat: Infinity }}
    className="text-7xl drop-shadow-2xl"
  >
    {food.category?.toLowerCase().includes("pizza")
      ? "🍕"
      : food.category?.toLowerCase().includes("burger")
      ? "🍔"
      : food.category?.toLowerCase().includes("biryani")
      ? "🍛"
      : food.category?.toLowerCase().includes("sushi")
      ? "🍣"
      : food.category?.toLowerCase().includes("drink")
      ? "🥤"
      : "🍽️"}
  </motion.div>
</div>

            <div className="p-5">

              <h2 className="text-2xl font-bold">
                {food.name}
              </h2>

              <p className="text-gray-400 mt-2">
                {food.description}
              </p>

              <p className="text-red-400 mt-3 font-semibold">
                ₹ {food.price}
              </p>

              <button
                onClick={() => addToCart(food.id)}
                className="mt-4 w-full bg-red-600 py-2 rounded-xl hover:bg-red-700"
              >
                Add To Cart
              </button>

            </div>

          </motion.div>

        ))}

      </div>

    </div>
  );
}

export default RestaurantMenu;