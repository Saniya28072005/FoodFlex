import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { motion } from "framer-motion";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  const fetchCart = () => {
    api.get("/cart/1")
      .then((res) => setCartItems(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeItem = async (cartItemId) => {
    await api.delete(`/cart/remove/${cartItemId}`);
    fetchCart();
  };

  const checkout = async () => {
    try {
      await api.post("/orders/checkout/1");
      alert("Order placed successfully");
      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.foodItem.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-black text-white px-10 py-10">
      <h1 className="text-4xl font-bold mb-8">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="bg-zinc-900 rounded-3xl p-10 text-center">
          <h2 className="text-2xl font-bold">Cart is empty</h2>
          <p className="text-gray-400 mt-2">
            Add food items from different restaurants to see them here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-5">
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.02 }}
                className="bg-zinc-900 rounded-3xl p-5 flex items-center justify-between shadow-lg"
              >
                <div className="flex items-center gap-5">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-red-700 to-black flex items-center justify-center text-4xl">
                    🍔
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold">
                      {item.foodItem.name}
                    </h2>

                    <p className="text-gray-400">
                      {item.foodItem.restaurant?.name}
                    </p>

                    <p className="text-red-400 font-semibold">
                      ₹{item.foodItem.price} × {item.quantity}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="bg-red-600 px-5 py-2 rounded-xl hover:bg-red-700"
                >
                  Remove
                </button>
              </motion.div>
            ))}
          </div>

          <div className="bg-zinc-900 rounded-3xl p-6 h-fit sticky top-28">
            <h2 className="text-2xl font-bold mb-5">Order Summary</h2>

            <div className="flex justify-between text-gray-300 mb-3">
              <span>Items</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="flex justify-between text-gray-300 mb-3">
              <span>Delivery Fee</span>
              <span>₹40</span>
            </div>

            <div className="flex justify-between text-gray-300 mb-3">
              <span>Platform Fee</span>
              <span>₹10</span>
            </div>

            <hr className="border-zinc-700 my-5" />

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>₹{totalAmount + 50}</span>
            </div>

            <button
              onClick={checkout}
              className="mt-6 w-full bg-red-600 py-3 rounded-xl font-semibold hover:bg-red-700"
            >
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;