// import { FaClock, FaMapMarkerAlt, FaTag } from "react-icons/fa";

// export default function PackageCard({
//   image,
//   destination,
//   price,
//   duration,
//   description,
//   offer,
// }) {
//   return (
//     <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
//       {/* Image */}
//       <div className="relative overflow-hidden">
//         <img
//           src={image}
//           alt={destination}
//           className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
//         />

//         {/* Offer Badge */}
//         <span className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
//           {offer}
//         </span>
//       </div>

//       {/* Content */}
//       <div className="p-6">
//         {/* Destination */}
//         <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
//           <FaMapMarkerAlt className="text-blue-600" />
//           {destination}
//         </h3>

//         {/* Price */}
//         <div className="flex items-center justify-between mb-3">
//           <p className="text-3xl font-bold text-green-600">
//             {price}
//           </p>
          
//           <div className="flex items-center gap-2 text-gray-600">
//             <FaClock className="text-orange-500" />
//             <span>{duration}</span>
//           </div>
//         </div>

//         {/* Description */}
//         <p className="text-gray-600 leading-7 mb-5">
//           {description}
//         </p>
        
//         {/* Offer */}
//         <div className="flex items-center gap-2 mb-6">
//           <FaTag className="text-red-500" />
//           <span className="font-semibold text-red-500">
//             Limited Time: {offer}
//           </span>
//         </div>

//         {/* CTA Buttons */}
//         <div className="flex gap-3">
//           <a
//             href="#enquiry"
//             className="flex-1 text-center bg-blue-500 hover:bg-blue-500 text-white py-7 rounded-full font-semibold transition duration-300"
//           >
//             Book Now
//           </a>

//           <a
//             href="#destinations"
//             className="flex-1 text-center border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white py-3 rounded-full font-semibold transition duration-300"
//           >
//             View Destination
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// }

import { Link } from "react-router-dom";
import { FaClock, FaMapMarkerAlt, FaTag } from "react-icons/fa";

export default function PackageCard({
  image,
  destination,
  price,
  duration,
  description,
  offer,
}) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={destination}
          className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
        />

        {/* Offer Badge */}
        <span className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
          {offer}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Destination */}
        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <FaMapMarkerAlt className="text-blue-600" />
          {destination}
        </h3>

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <p className="text-3xl font-bold text-green-600">
            {price}
          </p>

          <div className="flex items-center gap-2 text-gray-600">
            <FaClock className="text-orange-500" />
            <span>{duration}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 leading-7 mb-5">
          {description}
        </p>

        {/* Offer */}
        <div className="flex items-center gap-2 mb-6">
          <FaTag className="text-red-500" />
          <span className="font-semibold text-red-500">
            Limited Time: {offer}
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-5">
          <Link
            to="/enquiry"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            Book Now
          </Link>

          <Link
            to="/destinations"
            className="flex items-center gap-2 border-2 border-orange-500 text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            View Destination
          </Link>
        </div>
      </div>
    </div>
  );
}