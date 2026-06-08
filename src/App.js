// import React, { useState } from "react";
// import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
// import Register from "./Register";
// import Login from "./Login";
// import Home from "./Home";
// import Products from "./Products";
// import Carts from "./Carts";
// import PurchaseSuccess from "./PurchaseSuccess";

// function App() {
//   const [registeredUser, setRegisteredUser] = useState(null);
//   const location = useLocation(); // track current route

//   return (
//     <>
//       {/* Navigation Bar */}
//       <nav className="bg-blue-600 p-4 shadow-md">
//         <div className="max-w-6xl mx-auto flex justify-between items-center">
//           <h1 className="text-white font-bold text-xl">My App</h1>
//           <div className="space-x-4">
//             {location.pathname === "/home" ? (
//               // Show Home nav only after login success
//                  <>


//                <Link
//                 to="/home"
//                 className="text-white hover:text-yellow-300 transition"
//               >
//                 Home
//               </Link>

//               <Link
//                 to="/products"
//                 className="text-white hover:text-yellow-300 transition"
//               >
//                 Products
//               </Link>
                 
                 
                 
//                  </>



//             ) : (
//               // Show Register/Login otherwise
//               <>
//                 <Link
//                   to="/register"
//                   className="text-white hover:text-yellow-300 transition"
//                 >
//                   Register
//                 </Link>
//                 <Link
//                   to="/"
//                   className="text-white hover:text-yellow-300 transition"
//                 >
//                   Login
//                 </Link>
//               </>
//             )}
//           </div>
//         </div>
//       </nav>

//       {/* Routes */}
//       <div className="p-6">
//         <Routes>
//           <Route
//             path="/register"
//             element={<Register setRegisteredUser={setRegisteredUser} />}
//           />
//           <Route
//             path="/"
//             element={<Login registeredUser={registeredUser} />}
//           />
//           <Route
//             path="/home"
//             element={<Home setRegisteredUser={setRegisteredUser} />}
//           />

//           <Route
//           path="/products"
//         element={<Products />}
//           />

//           <Route path="/cart" element={<Carts />} />

//           <Route path="/purchase-success" element={<PurchaseSuccess />} />
//         </Routes>

        

//       </div>
//     </>
//   );
// }

// export default function WrappedApp() {
//   return (
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   );
// }



import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import Home from "./Home";
import Products from "./Products";
import Carts from "./Carts";
import PurchaseSuccess from "./PurchaseSuccess";

function App() {
  const [registeredUser, setRegisteredUser] = useState(null);
  const location = useLocation();

  // Check if user is logged in (navigated past login)
  const isLoggedIn = location.pathname !== "/" && location.pathname !== "/register";

  return (
    <>
      {/* Navigation Bar */}
      <nav className="bg-blue-600 p-4 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-white font-bold text-xl">My App</h1>
          <div className="space-x-4">
            {!isLoggedIn ? (
              <>
                {/* Show Register/Login before login */}
                <Link
                  to="/register"
                  className="text-white hover:text-yellow-300 transition"
                >
                  Register
                </Link>
                <Link
                  to="/"
                  className="text-white hover:text-yellow-300 transition"
                >
                  Login
                </Link>
              </>
            ) : (
              <>
                {/* Show Home/Products/Cart after login */}
                <Link
                  to="/home"
                  className="text-white hover:text-yellow-300 transition"
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  className="text-white hover:text-yellow-300 transition"
                >
                  Products
                </Link>
                <Link
                  to="/cart"
                  className="text-white hover:text-yellow-300 transition"
                >
                  Cart
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Routes */}
      <div className="p-6">
        <Routes>
          <Route
            path="/register"
            element={<Register setRegisteredUser={setRegisteredUser} />}
          />
          <Route
            path="/"
            element={<Login registeredUser={registeredUser} />}
          />
          <Route
            path="/home"
            element={<Home setRegisteredUser={setRegisteredUser} />}
          />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Carts />} />
          <Route path="/purchase-success" element={<PurchaseSuccess />} />
        </Routes>
      </div>
    </>
  );
}

export default function WrappedApp() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

