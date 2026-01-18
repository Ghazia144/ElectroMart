import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

const Product = () => {
  const { addToCart } = useCart();
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <div>Product not found.</div>;

  return (
    <div className="flex flex-col md:flex-row gap-8 p-8 bg-white h-screen mb-20 max-md:h-1/2">
      <div className="flex-1 flex justify-center items-center border w-90 h-90">
        <img src={product.image} alt={product.name} className="w-80 h-80 object-contain" />
      </div>
      <div className="flex-1 flex flex-col justify-start max-md:items-center">
        <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
        <p className="text-2xl text-blue-800 font-semibold mb-4">${product.price}</p>
        <ul className="mb-6 list-disc pl-5 text-xl max-sm:text-lg">
          {product.description.map((point, idx) => (
            <li key={idx} className="mb-2">{point}</li>
          ))}
        </ul>
        <div className="flex gap-4 mt-60 max-md:mt-6">
          <button className="bg-blue-800 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition duration-100">Buy Now</button>
          <button onClick={() => addToCart(product)} className="bg-gray-200 text-blue-800 px-6 py-2 rounded-full font-semibold border border-blue-800 hover:shadow-lg hover:scale-105 transition duration-100">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default Product;