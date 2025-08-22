import api from '../api/axios'
import { Toaster, toast } from "sonner";
export default function ProductCard({ product}) {

const addToCart = async (products) => {
  try {
    const res = await api.post('/api/addToCart', products)
    console.log(res.data, 'response from backend')
    if(res.status == 201){
      toast.success(res.data.message)
    }
  } catch (error) {
    console.error(error)
  }
}
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
       <Toaster />
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded-lg"
      />
      <h2 className="text-lg font-semibold mt-2">{product.name}</h2>
      <p className="text-gray-500">${product.price}</p>
      <button
        onClick={() =>addToCart(product)}
        className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
}
