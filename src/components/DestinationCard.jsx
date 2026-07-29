// import { FaMapMarkerAlt, FaClock, FaRupeeSign } from "react-icons/fa";

// export default function DestinationCard({
//   image,
//   destination,
//   country,
//   price,
//   duration,
// }) {
//   return (
//     <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
//       {/* Destination Image */}
//       <div className="overflow-hidden">
//         <img
//           src={image}
//           alt={destination}
//           className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
//         />
//       </div>

//       {/* Card Content */}
//       <div className="p-6">
//         <h3 className="text-2xl font-bold text-gray-800">
//           {destination}
//         </h3>

//         <div className="flex items-center gap-2 mt-2 text-gray-600">
//           <FaMapMarkerAlt className="text-red-500" />
//           <span>{country}</span>
//         </div>

//         <div className="flex items-center gap-2 mt-4 text-blue-600 font-semibold">
//           <FaRupeeSign />
//           <span>{price}</span>
//         </div>

//         <div className="flex items-center gap-2 mt-3 text-gray-600">
//           <FaClock className="text-orange-500" />
//           <span>{duration}</span>
//         </div>

//         {/* CTA Button */}
//         <a
//           href="#enquiry"
//           className="block mt-6 bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-full font-semibold transition duration-300"
//         >
//           Book This Trip
//         </a>
//       </div>
//     </div>
//   );
// }

import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaClock, FaRupeeSign } from "react-icons/fa";


export default function DestinationCard({
  image,
  destination,
  country,
  price,
  duration,
}) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      {/* Destination Image */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={destination}
          className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Card Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800">
          {destination}
        </h3>

        <div className="flex items-center gap-2 mt-2 text-gray-600">
          <FaMapMarkerAlt className="text-red-500" />
          <span>{country}</span>
        </div>

        <div className="flex items-center gap-2 mt-4 text-blue-600 font-semibold">
          <FaRupeeSign />
          <span>{price}</span>
        </div>

        <div className="flex items-center gap-2 mt-3 text-gray-600">
          <FaClock className="text-orange-500" />
          <span>{duration}</span>
        </div>

        {/* CTA Button */}
        <Link
          to="/enquiry"
          className="block mt-6 bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-full font-semibold transition duration-300"
        >
          Book This Trip
        </Link>
      </div>
    </div>
  );
}