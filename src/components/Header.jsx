// import { FaPlaneDeparture } from "react-icons/fa";

// export default function Header({ agencyName }) {
//   return (
//     <header className="bg-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//         {/* Logo */}
//         <div className="flex items-center gap-2">
//           <FaPlaneDeparture className="text-3xl text-blue-600" />
//           <h1 className="text-2xl font-bold text-gray-800">
//             {agencyName}
//           </h1>
//         </div>

//         {/* Navigation */}
//         <nav className="hidden md:flex items-center gap-8 font-medium">
//           <a
//             href="#home"
//             className="text-gray-700 hover:text-blue-600 transition"
//           >
//             Home
//           </a>

//           <a
//             href="#destinations"
//             className="text-gray-700 hover:text-blue-600 transition"
//           >
//             Destinations
//           </a>

//           <a
//             href="#packages"
//             className="text-gray-700 hover:text-blue-600 transition"
//           >
//             Packages
//           </a>

//           <a
//             href="#reviews"
//             className="text-gray-700 hover:text-blue-600 transition"
//           >
//             Reviews
//           </a>

//           <a
//             href="#enquiry"
//             className="text-gray-700 hover:text-blue-600 transition"
//           >
//             Contact
//           </a>
//         </nav>

//         {/* CTA Button */}
//         <a
//           href="#enquiry"
//           className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition duration-300"
//         >
//           Book Now
//         </a>
//       </div>
//     </header>
//   );
// }

import { useState } from "react";
import { FaPlaneDeparture, FaBars, FaTimes } from "react-icons/fa";

export default function Header({ agencyName }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <FaPlaneDeparture className="text-3xl text-blue-600" />
          <h1 className="text-lg sm:text-2xl font-bold text-gray-800">
            {agencyName}
          </h1>
        </div>

        {/* Desktop Navigation */}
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

        {/* Desktop Button */}
        <a
          href="#enquiry"
          className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition"
        >
          Book Now
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 py-4" : "max-h-0"
        } bg-white shadow-md`}
      >
        <nav className="flex flex-col items-center gap-5 font-medium">
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="text-gray-700 hover:text-blue-600"
          >
            Home
          </a>

          <a
            href="#destinations"
            onClick={() => setMenuOpen(false)}
            className="text-gray-700 hover:text-blue-600"
          >
            Destinations
          </a>

          <a
            href="#packages"
            onClick={() => setMenuOpen(false)}
            className="text-gray-700 hover:text-blue-600"
          >
            Packages
          </a>

          <a
            href="#reviews"
            onClick={() => setMenuOpen(false)}
            className="text-gray-700 hover:text-blue-600"
          >
            Reviews
          </a>

          <a
            href="#enquiry"
            onClick={() => setMenuOpen(false)}
            className="text-gray-700 hover:text-blue-600"
          >
            Contact
          </a>

          <a
            href="#enquiry"
            onClick={() => setMenuOpen(false)}
            className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition mb-2"
          >
            Book Now
          </a>
        </nav>
      </div>
    </header>
  );
}

