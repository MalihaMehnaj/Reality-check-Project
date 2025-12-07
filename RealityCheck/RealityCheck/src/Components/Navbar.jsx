import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600" />
          <span className="text-xl font-semibold text-white">Reality Check</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-300">
          {['Landing', 'Demo', 'Dashboard', 'Scan', 'Results', 'Expert', 'Flow'].map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase()}`}
              className="hover:text-cyan-400 transition duration-200"
            >
              {item}
            </Link>
          ))}
          <Link to="/signup" className="text-cyan-400 font-medium hover:text-cyan-300 transition">
            User Sign Up
          </Link>
          <Link to="/expert-apply" className="text-purple-400 font-medium hover:text-purple-300 transition">
            Expert Apply
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-dark/95 border-t border-gray-800">
          <div className="flex flex-col gap-4 py-4 px-6 text-gray-300">
            {['Landing', 'Demo', 'Dashboard', 'Scan', 'Results', 'Expert', 'Flow'].map((item) => (
              <Link key={item} to={`/${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="hover:text-cyan-400">
                {item}
              </Link>
            ))}
            <Link to="/signup" onClick={() => setIsOpen(false)} className="text-cyan-400 font-medium">User Sign Up</Link>
            <Link to="/expert-apply" onClick={() => setIsOpen(false)} className="text-purple-400 font-medium">Expert Apply</Link>
          </div>
        </div>
      )}
    </nav>
  );
}