// import React, { useState, useEffect } from "react";

// function Carts() {
//   const [cartItems, setCartItems] = useState([]);

//   useEffect(() => {
//     const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
//     setCartItems(savedCart);
//   }, []);

//   const checkout = async () => {
//     if (cartItems.length === 0) {
//       alert("Your cart is empty!");
//       return;
//     }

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
//     localStorage.removeItem("cart");
//     setCartItems([]);
//   };

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
//       {cartItems.length === 0 ? (
//         <p>No items in cart.</p>
//       ) : (
//         <>
//           <ul className="space-y-2">
//             {cartItems.map((item, index) => (
//               <li key={index} className="flex justify-between border-b pb-2">
//                 <span>{item.title}</span>
//                 <span>${item.price}</span>
//               </li>
//             ))}
//           </ul>
//           <button
//             onClick={checkout}
//             className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//           >
//             Buy Now
//           </button>
//         </>
//       )}
//     </div>
//   );
// }

// export default Carts;








// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// function Cart() {
//   const [cartItems, setCartItems] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
//     setCartItems(savedCart);
//   }, []);

//   const checkout = async () => {
//     if (cartItems.length === 0) {
//       alert("Your cart is empty!");
//       return;
//     }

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
//     localStorage.removeItem("cart");
//     setCartItems([]);
//     navigate("/products"); // after checkout, go back to products
//   };

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
//       {cartItems.length === 0 ? (
//         <p>No items in cart.</p>
//       ) : (
//         <>
//           <ul className="space-y-2">
//             {cartItems.map((item, index) => (
//               <li key={index} className="flex justify-between border-b pb-2">
//                 <span>{item.title}</span>
//                 <span>${item.price}</span>
//               </li>
//             ))}
//           </ul>
//           <div className="mt-6 flex space-x-4">
//             <button
//               onClick={checkout}
//               className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//             >
//               Buy Now
//             </button>
//             <button
//               onClick={() => navigate("/products")}
//               className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
//             >
//               Go Back to Products
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default Cart;


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Carts() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }, []);

  const checkout = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Fake Store API checkout
    await fetch("https://fakestoreapi.com/carts", {
      method: "POST",
      body: JSON.stringify({
        userId: 1,
        date: new Date(),
        products: cartItems.map(item => ({
          productId: item.id,
          quantity: 1
        }))
      }),
      headers: { "Content-Type": "application/json" }
    });

    // Calculate total
    const totalAmount = cartItems.reduce((sum, item) => sum + item.price, 0);

    // Save purchase info in localStorage
    localStorage.setItem("purchase", JSON.stringify({
      items: cartItems,
      total: totalAmount
    }));

    // Clear cart
    localStorage.removeItem("cart");
    setCartItems([]);

    // Redirect to success page
    navigate("/purchase-success");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <ul className="space-y-2">
            {cartItems.map((item, index) => (
              <li key={index} className="flex justify-between border-b pb-2">
                <span>{item.title}</span>
                <span>${item.price}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex space-x-4">
            <button
              onClick={checkout}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Buy Now
            </button>
            <button
              onClick={() => navigate("/products")}
              className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
            >
              Go Back to Products
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Carts;
