import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Wireless Headphones", price: 59, image: "https://picsum.photos/200/200?1" },
  { id: 2, name: "Smart Watch", price: 99, image: "https://picsum.photos/200/200?2" },
  { id: 3, name: "Gaming Mouse", price: 29, image: "https://picsum.photos/200/200?3" },
  { id: 4, name: "Laptop Bag", price: 45, image: "https://picsum.photos/200/200?4" },
];

export default function Home({ }) {
  return (
    <div className="p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
