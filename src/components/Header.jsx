import { FaPlaneDeparture } from "react-icons/fa";

export default function Header({ agencyName }) {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <FaPlaneDeparture className="text-3xl text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-800">
            {agencyName}
          </h1>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-medium">
          <a
            href="#home"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Home
          </a>

          <a
            href="#destinations"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Destinations
          </a>

          <a
            href="#packages"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Packages
          </a>

          <a
            href="#reviews"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Reviews
          </a>

          <a
            href="#enquiry"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Contact
          </a>
        </nav>

        {/* CTA Button */}
        <a
          href="#enquiry"
          className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition duration-300"
        >
          Book Now
        </a>
      </div>
    </header>
  );
}