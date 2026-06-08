import React from "react";
import { useNavigate } from "react-router-dom";

function Home({ setRegisteredUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setRegisteredUser(null);
    navigate("/");
  };

  return (
    <div className="p-6 text-center bg-gray-100 min-h-screen flex flex-col items-center justify-center">
      <h2 className="text-3xl font-bold text-blue-700">Welcome Home!</h2>
      <p className="mt-2 text-gray-600">
        You logged in successfully with your registered credentials.
      </p>

      <button
        onClick={handleLogout}
        className="mt-6 px-6 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
      >
        Logout
      </button>
    </div>
  );
}

export default Home;
