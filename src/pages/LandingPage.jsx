import React from "react";
import { Link } from "react-router-dom";
export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-indigo-600">SkillBridge</div>
          <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
            <a href="#features" className="hover:text-indigo-600">Opportunities</a>
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>
          <div className="flex gap-3">
            <button className="hidden md:inline-block px-4 py-2 rounded-md border"><Link to="/login">Login</Link>
</button>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-md"><Link to="/signup">Sign Up</Link>
</button>
          </div>
        </div>
      </header>

      {/* HERO SECTION with Image */}
      <section className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24 grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT: TEXT */}
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Connecting <span className="text-indigo-600">Volunteers</span>  
              with NGOs Worldwide
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              Discover meaningful opportunities, showcase your talent, and help NGOs 
              create real impact through skill-based volunteering.
            </p>

            <div className="mt-8 flex gap-4">
              <a
                href="#features"
                className="bg-indigo-600 text-white px-6 py-3 rounded-md font-medium hover:bg-indigo-700"
              >
                Get Started
              </a>
              <a
                href="#about"
                className="border px-6 py-3 rounded-md font-medium hover:bg-gray-100"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* RIGHT: IMAGE */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&q=80&w=1200"
              alt="Volunteering teamwork"
              className="rounded-xl shadow-lg object-cover w-full max-h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">Platform Features</h2>

          <div className="grid gap-6 md:grid-cols-3">
            <FeatureCard title="User Profiles">
              Volunteers and NGOs can create rich profiles listing skills, locations and bios.
            </FeatureCard>
            <FeatureCard title="Opportunity Listings">
              NGOs can post opportunities with skill filters and durations.
            </FeatureCard>
            <FeatureCard title="Real-time Chat">
              Built-in messaging simplifies communication between volunteers and organizations.
            </FeatureCard>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold mb-4">About SkillBridge</h3>
          <p className="text-gray-600">
            SkillBridge helps volunteers find skill-based positions and helps NGOs discover the talent they need.
            Filter by skills, location, availability and apply with one click.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-gray-900 text-white py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="text-lg font-semibold">SkillBridge</div>
          <p className="text-gray-400 text-sm mt-2">support@skillbridge.org</p>
          <p className="mt-4 text-gray-500 text-sm">
            © {new Date().getFullYear()} SkillBridge — All rights reserved
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ title, children }) {
  return (
    <div className="p-6 bg-white shadow-sm rounded-lg">
      <h4 className="text-xl font-semibold text-indigo-600 mb-2">{title}</h4>
      <p className="text-gray-600">{children}</p>
    </div>
  );
}
