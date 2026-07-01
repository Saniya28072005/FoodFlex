import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/restaurants")
      .then((res) => setRestaurants(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredRestaurants = restaurants.filter((restaurant) =>
    restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(search.toLowerCase()) ||
    restaurant.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white">

      <section className="px-10 py-20 bg-gradient-to-r from-black via-gray-900 to-red-950">
        <h1 className="text-6xl font-extrabold mb-4">
          FoodFlex
        </h1>

        <p className="text-xl text-gray-300 max-w-2xl">
          Order from multiple restaurants in one cart. Discover top restaurants, trending cuisines, and your favorite meals in one place.
        </p>

        <div className="mt-8 flex gap-4">
          <input
            type="text"
            placeholder="Search restaurants, cuisine, location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-xl px-5 py-3 rounded-xl bg-white text-black outline-none"
          />

          <button className="px-6 py-3 bg-red-600 rounded-xl font-semibold hover:bg-red-700">
            Search
          </button>
        </div>
      </section>

      <section className="px-10 py-10">
        <h2 className="text-3xl font-bold mb-6">
          Popular Restaurants
        </h2>

        <div className="flex gap-6 overflow-x-auto pb-6">
          {filteredRestaurants.map((restaurant) => (
            <motion.div
              key={restaurant.id}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.97 }}
              className="min-w-[260px] bg-zinc-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-red-700/40 transition"
            >
              <div className="h-40 bg-gradient-to-br from-red-700 to-black flex items-center justify-center">
                <span className="text-5xl">🍽️</span>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold">
                  {restaurant.name}
                </h3>

                <p className="text-gray-400">
                  {restaurant.location}
                </p>

                <p className="text-red-400 font-semibold">
                  {restaurant.cuisine}
                </p>

                <p className="mt-2">
                  ⭐ {restaurant.rating}
                </p>

               <Link to={`/restaurant/${restaurant.id}`}>
  <button className="mt-4 w-full bg-red-600 py-2 rounded-xl hover:bg-red-700">
    View Menu
  </button>
</Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Restaurants;