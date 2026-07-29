// import {
//   FaPlaneDeparture,
//   FaPhoneAlt,
//   FaEnvelope,
//   FaMapMarkerAlt,
//   FaFacebookF,
//   FaInstagram,
//   FaTwitter,
//   FaArrowUp,
// } from "react-icons/fa";
// import { Link } from "react-router-dom";

// export default function Footer({ agencyName, contactNumber }) {
//   const year = new Date().getFullYear();

//   return (
//     <footer className="bg-gray-900 text-white pt-16">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Footer Content */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">

//           {/* Agency */}
//           <div>
//             <div className="flex items-center gap-3 mb-4">
//               <FaPlaneDeparture className="text-3xl text-orange-400" />
//               <h2 className="text-2xl font-bold">SkyWay Travel</h2>
//             </div>

//             <p className="text-gray-300 leading-7">
//               Explore the world with confidence. We provide unforgettable travel
//               experiences, affordable packages, and excellent customer support.
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="text-xl font-semibold mb-5">Quick Links</h3>

//             <ul className="space-y-3 text-gray-300">
//               <li>
//                 <Link to="/" className="hover:text-orange-400">
//                   Home
//                 </Link>
//               </li>

//               <li>
//                 <Link to="/destinations" className="hover:text-orange-400">
//                   Destinations
//                 </Link>
//               </li>

//               <li>
//                 <Link to="/packages" className="hover:text-orange-400">
//                   Packages
//                 </Link>
//               </li>

//               <li>
//                 <Link to="/reviews" className="hover:text-orange-400">
//                   Reviews
//                 </Link>
//               </li>

//               <li>
//                 <Link to="/enquiry" className="hover:text-orange-400">
//                   Contact
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h3 className="text-xl font-semibold mb-5">Contact</h3>

//             <div className="space-y-4 text-gray-300">
//               <p className="flex items-center gap-3">
//                 <FaPhoneAlt className="text-orange-400" />
//                 <a
//                   href={`tel:${contactNumber}`}
//                   className="hover:text-orange-400"
//                 >
//                   {9876543210}
//                 </a>
//               </p>

//               <p className="flex items-center gap-3">
//                 <FaEnvelope className="text-orange-400" />
//                 skywaytravels@gmail.com
//               </p>

//               <p className="flex items-center gap-3">
//                 <FaMapMarkerAlt className="text-orange-400" />
//                 Ahmedabad, Gujarat, India
//               </p>
//             </div>
//           </div>

//           {/* Social */}
//           <div>
//             <h3 className="text-xl font-semibold mb-5">Follow Us</h3>

//             <div className="flex gap-4 mb-6">
//               <a
//                 href="#"
//                 className="bg-white text-gray-900 p-3 rounded-full hover:bg-blue-500 hover:text-white transition"
//               >
//                 <FaFacebookF />
//               </a>

//               <a
//                 href="#"
//                 className="bg-white text-gray-900 p-3 rounded-full hover:bg-pink-500 hover:text-white transition"
//               >
//                 <FaInstagram />
//               </a>

//               <a
//                 href="#"
//                 className="bg-white text-gray-900 p-3 rounded-full hover:bg-blue-500 hover:text-white transition"
//               >
//                 <FaTwitter />
//               </a>
//             </div>

//             {/* Back to Home */}
//             <Link
//               to="/"
//               className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-full transition"
//             >
//               <FaArrowUp />
//               Back to Home
//             </Link>
//           </div>
//         </div>

//         {/* Bottom Footer */}
//         <div className="border-t border-gray-700 py-6 text-center text-gray-400">
//           <p>
//             © SkyWay Travel 2026. All Rights Reserved.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }

import {
  FaPlaneDeparture,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaArrowUp,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer({ agencyName, contactNumber }) {
  const year = new Date().getFullYear();

  // Scroll page to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gray-900 text-white pt-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">

          {/* Agency */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <FaPlaneDeparture className="text-3xl text-orange-400" />
              <h2 className="text-2xl font-bold">
                {agencyName || "SkyWay Travel"}
              </h2>
            </div>

            <p className="text-gray-300 leading-7">
              Explore the world with confidence. We provide unforgettable travel
              experiences, affordable packages, and excellent customer support.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-5">Quick Links</h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link
                  to="/"
                  onClick={scrollToTop}
                  className="hover:text-orange-400 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/destinations"
                  onClick={scrollToTop}
                  className="hover:text-orange-400 transition"
                >
                  Destinations
                </Link>
              </li>

              <li>
                <Link
                  to="/packages"
                  onClick={scrollToTop}
                  className="hover:text-orange-400 transition"
                >
                  Packages
                </Link>
              </li>

              <li>
                <Link
                  to="/reviews"
                  onClick={scrollToTop}
                  className="hover:text-orange-400 transition"
                >
                  Reviews
                </Link>
              </li>

              <li>
                <Link
                  to="/enquiry"
                  onClick={scrollToTop}
                  className="hover:text-orange-400 transition"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-5">Contact</h3>

            <div className="space-y-4 text-gray-300">
              <p className="flex items-center gap-3">
                <FaPhoneAlt className="text-orange-400" />
                <a
                  href={`tel:${contactNumber || "9876543210"}`}
                  className="hover:text-orange-400"
                >
                  {contactNumber || "9876543210"}
                </a>
              </p>

              <p className="flex items-center gap-3">
                <FaEnvelope className="text-orange-400" />
                skywaytravels@gmail.com
              </p>

              <p className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-orange-400" />
                Ahmedabad, Gujarat, India
              </p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-semibold mb-5">Follow Us</h3>

            <div className="flex gap-4 mb-6">
              <a
                href="#"
                className="bg-white text-gray-900 p-3 rounded-full hover:bg-blue-500 hover:text-white transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="bg-white text-gray-900 p-3 rounded-full hover:bg-pink-500 hover:text-white transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="bg-white text-gray-900 p-3 rounded-full hover:bg-blue-500 hover:text-white transition"
              >
                <FaTwitter />
              </a>
            </div>

            {/* Back to Home */}
            <Link
              to="/"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-full transition"
            >
              <FaArrowUp />
              Back to Home
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 py-6 text-center text-gray-400">
          <p>
            © {year} {agencyName || "SkyWay Travel"}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
