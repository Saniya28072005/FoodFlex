import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders/user/1")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-10 py-8">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>

      {orders.map((order) => (
        <div key={order.id} className="bg-white p-5 rounded-2xl shadow mb-4">
          <h2 className="text-xl font-bold">Order #{order.id}</h2>
          <p>Total Amount: ₹{order.totalAmount}</p>
          <p>Status: {order.status}</p>
          <p>Date: {order.createdAt}</p>
        </div>
      ))}
    </div>
  );
}

export default Orders;