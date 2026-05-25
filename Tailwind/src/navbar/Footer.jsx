import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-8 lg:px-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between">
        {/* Brand */}
        <div className="mb-6 md:mb-0">
          <h3 className="text-2xl font-bold mb-2">EXPLORE</h3>
          <p className="text-gray-400">
            Your journey to unforgettable experiences starts here.
          </p>
        </div>

        {/* Links + Newsletter */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="text-gray-400 space-y-1">
              <li>
                <a href="#" className="hover:text-yellow-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition">
                  Tours
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-2">Newsletter</h4>
            <input
              type="email"
              placeholder="Email address"
              className="px-4 py-2 rounded-full text-gray-900 w-full mb-2"
            />
            <button className="bg-yellow-500 hover:bg-yellow-600 px-6 py-2 rounded-full text-white font-semibold transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <p className="text-gray-500 text-center mt-8">
        © 2026 Explore Tourism. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;