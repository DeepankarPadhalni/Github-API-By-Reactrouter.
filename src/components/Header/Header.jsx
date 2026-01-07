import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="shadow sticky z-50 top-0">
      <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-7xl">
          
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="https://www.bing.com/th/id/OIP.WPJj0Rxsbl9Wtj9rXu_BJwHaD3?w=294&h=211&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2"
              className="mr-3 h-12"
              alt="Logo"
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
            aria-controls="mobile-menu-2"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            {!isMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </button>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center lg:order-2 space-x-2">
            <Link 
              to="/login" 
              className="text-gray-800 hover:bg-gray-50 px-4 py-2 rounded transition-colors"
            >
              Log in
            </Link>
            <Link 
              to="/start" 
              className="text-white bg-orange-700 hover:bg-orange-800 border border-orange-700 rounded px-4 py-2 transition-colors"
            >
              Get started
            </Link>
          </div>

          {/* Navigation Menu */}
          <div 
            className={`${
              isMenuOpen ? "block" : "hidden"
            } justify-between items-center w-full lg:flex lg:w-auto lg:order-1`}
            id="mobile-menu-2"
          >
            <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
              <li>
                <NavLink
                  to="/"
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b 
                     ${isActive ? "text-orange-700" : "text-gray-700"}
                     border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent 
                     lg:border-0 hover:text-orange-700 lg:p-0`
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b 
                     ${isActive ? "text-orange-700" : "text-gray-700"}
                     border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent 
                     lg:border-0 hover:text-orange-700 lg:p-0`
                  }
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b 
                     ${isActive ? "text-orange-700" : "text-gray-700"}
                     border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent 
                     lg:border-0 hover:text-orange-700 lg:p-0`
                  }
                >
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/github"
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b 
                     ${isActive ? "text-orange-700" : "text-gray-700"}
                     border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent 
                     lg:border-0 hover:text-orange-700 lg:p-0`
                  }
                >
                  Github
                </NavLink>
              </li>
            </ul>

            {/* Mobile Buttons */}
            <div className="flex flex-col space-y-2 mt-4 lg:hidden pb-4">
              <Link 
                to="/login" 
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-800 hover:bg-gray-50 px-4 py-2 rounded transition-colors text-center"
              >
                Log in
              </Link>
              <Link 
                to="/start" 
                onClick={() => setIsMenuOpen(false)}
                className="text-white bg-orange-700 hover:bg-orange-800 border border-orange-700 rounded px-4 py-2 transition-colors text-center"
              >
                Get started
              </Link>
            </div>
          </div>

        </div>
      </nav>
    </header>
  );
}