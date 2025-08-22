import { Link } from "react-router-dom";

export default function Navbar({}) {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between">
      <Link to="/" ><div className="text-xl font-bold">My Shop</div></Link>
      <div className="flex gap-4">
       
        <Link to="/cart" className="hover:text-blue-600">
          Cart (1)
        </Link>
      </div>
    </nav>
  );
}
