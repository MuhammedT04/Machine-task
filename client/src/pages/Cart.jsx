import api from "../api/axios";
import { useEffect } from "react";
import { useState } from "react";
import { Trash } from 'lucide-react';
import { Toaster, toast } from "sonner";

export default function Cart({}) {
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    const cartList = async () => {
      try {
        const res = await api.get("/api/cartView");
        setCartData(res.data.data);
    
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };
    cartList();
  }, [cartData]);

  const Edit = async (value, id) => {
    await api.post("/api/edit", { quantity: value, id });
  };

  const deletes = async (id)=>{
     await api.delete(`/api/deleteItem/${id}`);
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cartData.length === 0 ? (
        <p className="text-gray-500">Cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cartData.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-white p-4 rounded-lg shadow"
            >
              <img src={item.image} className="w-25 h-25" alt="" />

              <h3 className="font-semibold">{item.prodectName}</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => Edit(Math.max(1, item.quantity - 1), item.id)}
                  className="px-2 py-1 border rounded"
                >
                  -
                </button>

                <input
                  type="number"
                  min="1"
                  value={item.quantity ?? 1}
                  onChange={(e) =>
                    Edit(Math.max(1, Number(e.target.value)), item.id)
                  }
                  className="w-12 border border-gray-400 rounded px-1 text-center"
                />

                <button
                  onClick={() => Edit(item.quantity + 1, item.id)}
                  className="px-2 py-1 border rounded"
                >
                  +
                </button>
              </div>

              <p className="text-gray-500">
                ${item.price} × {item.quantity}
              </p>

              <p className="font-bold">${item.price * item.quantity}.00</p>
              <button onClick={()=>deletes(item.id)}>
               <Trash size={19}/>
              </button>
            </div>
          ))}
          <div className="flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span>
              $
              {cartData.reduce(
                (acc, item) => acc + item.price * item.quantity,
                0
              )}
              .00
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
