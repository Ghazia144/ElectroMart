import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import products from "../data/products";

const CartPage = () => {
  const { cart, removeFromCart } = useCart();
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  return (
    <div className="p-6 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul className="space-y-4">
          {cart.map((item) => (
            <Link key={item.id} to={`/product/${item.id}`}>
              <li className="flex flex-col md:flex-row md:items-center border rounded-lg p-4 gap-4 hover:shadow-md transition">
                {/* Product Image */}
                <div className="flex-shrink-0 flex justify-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 md:w-32 md:h-32 object-contain"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <h2 className="font-bold text-lg md:text-xl">
                    {item.name} (x{item.quantity})
                  </h2>
                  <p className="text-blue-800 font-semibold text-base md:text-lg">
                    ${item.price * item.quantity}
                  </p>
                </div>

                {/* Remove Button */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    removeFromCart(item.id);
                  }}
                  className="self-start md:self-center rounded-full bg-blue-800 px-4 py-2 text-white text-sm hover:shadow-lg hover:scale-105 transition duration-200"
                >
                  Remove Item
                </button>
              </li>
            </Link>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CartPage;
