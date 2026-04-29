import { useState } from 'react';
import ImageSlider from './ImageSlider';
type MenuItem = { name: string; desc: string; price: number };
type CartItem = { name: string; price: number; quantity: number };


const MENU_DATA: MenuItem[] = 
[
  { name: "Wood-Fired Ribeye", desc: "16oz prime ribeye, charred and based with a garlic herb butter.", price: 47.99 },
  { name: "Smoked Cedar Salmon", desc: "Wild-caught salmon smoked on cedar planks with asparagus.", price: 23.99 },
  { name: "Charred Veggie Skewers", desc: "Seasonal local vegetables fire-roasted with a balsamic glaze.", price: 10.99 },
  { name: "The Grill Burger", desc: "A classic American cheese burger topped with caramelized onions and our special house sauce.", price: 17.99 },
  { name: "Cheesy Grilled Oysters", desc: "Grilled fresh oysters topped with grated parmesan, mozzarella, and accompanied with our house tabasco and lemon.", price: 26.99 },
  { name: "Lampchop Rack", desc: "An entire rack of lambchops. Grilled to perfection with garlic, herbs, and butter.", price: 42.99 },
];

export default function Menu() 
{
  const [cart, setCart] = useState<CartItem[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  const addToCart = (item: MenuItem) => 
  {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.name === item.name);
      if (existingItem) 
      {
        return prevCart.map((cartItem) =>
          cartItem.name === item.name
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...prevCart, { name: item.name, price: item.price, quantity: 1 }];
    });

    setNotification(`Added ${item.name} to cart!`);
    
    setTimeout(() =>
    {
      setNotification(null);
    }, 3000);
  };

  const removeFromCart = (nameToRemove: string) => 
  {
    setCart((prevCart) => 
    {
      const existingItem = prevCart.find((item) => item.name === nameToRemove);
      
      if (existingItem && existingItem.quantity > 1) 
      {
        return prevCart.map((item) =>
          item.name === nameToRemove
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      
      return prevCart.filter((item) => item.name !== nameToRemove);
    });
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="text-white p-5 md:px-[10%] pb-20">
      <h2 className="text-center text-4xl font-bold text-grill-red mb-8">From The Grill</h2>

      <div className="overflow-x-auto">
        <table className="w-full max-w-[900px] mx-auto border-collapse bg-black/60">
          <thead>
            <tr>
              <th className="p-5 text-left text-grill-red text-xl border-b border-neutral-700">DISH</th>
              <th className="p-5 text-left text-grill-red text-xl border-b border-neutral-700">DESCRIPTION</th>
              <th className="p-5 text-left text-grill-red text-xl border-b border-neutral-700">PRICE</th>
              <th className="p-5 border-b border-neutral-700"></th>
            </tr>
          </thead>

          <tbody>
            {MENU_DATA.map((dish) => (
              <tr key={dish.name} className="border-b border-neutral-700 hover:bg-white/5 transition-colors">
                <td className="p-5 font-bold">{dish.name}</td>
                <td className="p-5">{dish.desc}</td>
                <td className="p-5">${dish.price.toFixed(2)}</td>
                <td className="p-5">
                  <button 
                    onClick={() => addToCart(dish)}
                    className="bg-grill-red hover:bg-grill-red-hover text-white py-2 px-4 rounded font-bold transition-colors"
                  >
                    Add to Cart
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {notification &&
        (
          <div className="fixed top-24 left-1/2 transform -translate-x-1/2 bg-grill-red text-white px-6 py-3 rounded shadow-lg z-[100]">
            {notification}
          </div>
        )}
      </div>

      <section className="bg-black/95 border border-neutral-700 p-5 rounded-lg shadow-2xl relative w-[90%] mx-auto mt-10 md:fixed md:top-[100px] md:right-5 md:w-[350px] md:m-0 z-50">
        <h2 className="text-center text-grill-red text-2xl font-bold border-b border-neutral-700 pb-2 mb-4 mt-0">Your Cart</h2>
        
        <div className="min-h-[50px] max-h-[40vh] overflow-y-auto mb-5 text-lg">
          {cart.length === 0 ? (
            <p className="text-center text-gray-400">Your cart is empty.</p>
          ) : (
            cart.map((item) => (
              <div key={item.name} className="flex justify-between items-center py-2 border-b border-neutral-700 border-dashed">
                <span><strong>{item.name}</strong> (x{item.quantity})</span>
                <div className="flex items-center gap-4">
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                  <button 
                    onClick={() => removeFromCart(item.name)}
                    className="text-gray-400 hover:text-white border border-gray-400 hover:border-red-500 hover:bg-red-500 rounded-full w-6 h-6 flex items-center justify-center font-bold transition-colors"
                  >
                    X
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex justify-between items-center border-t border-neutral-700 pt-4">
          <h3 className="text-xl font-bold">Total: <span className="text-grill-red">${cartTotal.toFixed(2)}</span></h3>
          <button 
            onClick={clearCart}
            className="bg-neutral-600 hover:bg-red-500 text-white py-2 px-4 rounded transition-colors"
          >
            Clear Cart
          </button>
        </div>
      </section>

      <ImageSlider />
    </div>
  );
}