// import React, { useEffect, useState } from "react";

// function Products({ addToCart }) {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then(res => res.json())
//       .then(data => setProducts(data));
//   }, []);

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
//       {products.map(product => (
//         <div key={product.id} className="bg-white shadow rounded p-4">
//           <img src={product.image} alt={product.title} className="h-40 mx-auto" />
//           <h3 className="font-bold mt-2">{product.title}</h3>
//           <p className="text-gray-600">${product.price}</p>
//           <button
//             onClick={() => addToCart(product)}
//             className="mt-3 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//           >
//             Add to Cart
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Products;








// import React, { useEffect, useState } from "react";

// function Products() {
//   const [products, setProducts] = useState([]);
//   const [cartItems, setCartItems] = useState([]);

//   // Fetch products from Fake Store API
//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then(res => res.json())
//       .then(data => setProducts(data));
//   }, []);

//   // Add product to cart
//   const addToCart = (product) => {
//     setCartItems([...cartItems, product]);
//   };

//   // Simulate checkout
//   const checkout = async () => {
//     await fetch("https://fakestoreapi.com/carts", {
//       method: "POST",
//       body: JSON.stringify({
//         userId: 1,
//         date: new Date(),
//         products: cartItems.map(item => ({
//           productId: item.id,
//           quantity: 1
//         }))
//       }),
//       headers: { "Content-Type": "application/json" }
//     });
//     alert("Purchase successful! (Demo only)");
//     setCartItems([]);
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
//         Products
//       </h2>

//       {/* Product Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {products.map(product => (
//           <div key={product.id} className="bg-white shadow rounded p-4">
//             <img
//               src={product.image}
//               alt={product.title}
//               className="h-40 mx-auto"
//             />
//             <h3 className="font-bold mt-2 text-gray-800">{product.title}</h3>
//             <p className="text-gray-600">${product.price}</p>
//             <button
//               onClick={() => addToCart(product)}
//               className="mt-3 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
//             >
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* Cart Section */}
//       <div className="mt-10 bg-gray-100 p-6 rounded shadow">
//         <h3 className="text-xl font-bold mb-4">Your Cart</h3>
//         {cartItems.length === 0 ? (
//           <p>No items in cart.</p>
//         ) : (
//           <>
//             <ul className="space-y-2">
//               {cartItems.map((item, index) => (
//                 <li
//                   key={index}
//                   className="flex justify-between border-b pb-2 text-gray-700"
//                 >
//                   <span>{item.title}</span>
//                   <span>${item.price}</span>
//                 </li>
//               ))}
//             </ul>
//             <button
//               onClick={checkout}
//               className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//             >
//               Buy Now
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Products;




import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // Fetch products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // Add to cart → redirect to Cart page
  const addToCart = (product) => {
    // Save selected product in localStorage (simple demo)
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));

    // Redirect to Cart page
    navigate("/cart");
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
        Products
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white shadow rounded p-4">
            <img src={product.image} alt={product.title} className="h-40 mx-auto" />
            <h3 className="font-bold mt-2 text-gray-800">{product.title}</h3>
            <p className="text-gray-600">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="mt-3 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;


