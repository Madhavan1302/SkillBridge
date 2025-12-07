import React, { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../components/Input";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Login Data:", formData); 
    // Later -> axios.post("/api/login", formData)
  }

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&q=80&w=1200"
          className="w-full h-full object-cover"
          alt="login visual"
        />
      </div>

      <div className="flex items-center justify-center px-8 py-16">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-center text-indigo-600">Login</h2>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <Input
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              placeholder="Enter email"
              onChange={handleChange}
            />

            <Input
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              placeholder="Enter password"
              onChange={handleChange}
            />

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
            >
              <Link to="/">Login</Link>
            </button>

            <p className="text-center mt-4">
              Don’t have an account?{" "}
              <Link className="text-indigo-600 hover:underline" to="/signup">
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
