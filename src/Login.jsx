import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login({ registeredUser }) {
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (registeredUser) {
      setLoginData({
        username: registeredUser.username,
        password: registeredUser.password
      });
    }
  }, [registeredUser]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      registeredUser &&
      loginData.username === registeredUser.username &&
      loginData.password === registeredUser.password
    ) {
      navigate("/home");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold text-center text-green-600">User Login</h2>
      <form onSubmit={handleLogin} className="space-y-4 mt-4">
        <input type="text" placeholder="Username"
          value={loginData.username}
          onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
          required
          className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500" />
        <input type="password" placeholder="Password"
          value={loginData.password}
          onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
          required
          className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500" />
        <button type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
          Login
        </button>
      </form>
      {error && <p className="mt-3 text-red-500 text-center">{error}</p>}
    </div>
  );
}

export default Login;
