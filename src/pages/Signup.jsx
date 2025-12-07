import React, { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../components/Input";

export default function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    fullName: "",
    role: "volunteer",
    location: "",
    skills: "",
    organizationName: "",
    organizationDescription: "",
    websiteUrl: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Signup Data:", formData);
    // Later -> axios.post("/api/signup", formData)
  }

  const { role } = formData;

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&q=80&w=1200"
          className="w-full h-full object-cover"
          alt="signup visual"
        />
      </div>

      <div className="flex items-center justify-center px-8 py-16">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-center text-indigo-600">Create Account</h2>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <Input label="Username" name="username" value={formData.username} onChange={handleChange} placeholder="Enter username" />

            <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Enter email" />

            <Input label="Password" name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Create password" />

            <Input label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Enter full name" />

            {/* Role */}
            <div>
              <label className="block mb-1 font-medium">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full border px-4 py-2 rounded-lg"
              >
                <option value="volunteer">Volunteer</option>
                <option value="ngo">NGO / Organization</option>
              </select>
            </div>

            <Input label="Location" name="location" value={formData.location} onChange={handleChange} placeholder="Enter location" />

            {/* Volunteer fields */}
            {role === "volunteer" && (
              <Input label="Skills" name="skills" value={formData.skills} onChange={handleChange} placeholder="e.g. React, Writing, Design" />
            )}

            {/* NGO fields */}
            {role === "ngo" && (
              <>
                <Input label="Organization Name" name="organizationName" value={formData.organizationName} onChange={handleChange} placeholder="Enter organization name" />

                <div>
                  <label className="block mb-1 font-medium">Organization Description</label>
                  <textarea
                    name="organizationDescription"
                    value={formData.organizationDescription}
                    onChange={handleChange}
                    placeholder="Describe your organization"
                    className="w-full border px-4 py-2 rounded-lg"
                    rows="3"
                  ></textarea>
                </div>

                <Input label="Website URL" name="websiteUrl" type="url" value={formData.websiteUrl} onChange={handleChange} placeholder="https://example.org" />
              </>
            )}

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
            >
              <Link to="/login">Sign Up</Link>
            </button>

            <p className="text-center mt-4">
              Already have an account?{" "}
              <Link className="text-indigo-600 hover:underline" to="/login">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
