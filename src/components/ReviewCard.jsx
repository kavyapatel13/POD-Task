// import { FaStar, FaRegStar, FaUserCircle } from "react-icons/fa";

// export default function ReviewCard({
//   name,
//   review,
//   rating,
// }) {
//   return (
//     <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-6">
//       {/* User Icon */}
//       <div className="flex justify-center mb-4">
//         <FaUserCircle className="text-6xl text-blue-600" />
//       </div>

//       {/* Rating */}
//       <div className="flex justify-center mb-4">
//         {[...Array(5)].map((_, index) =>
//           index < rating ? (
//             <FaStar
//               key={index}
//               className="text-yellow-400 text-xl"
//             />
//           ) : (
//             <FaRegStar
//               key={index}
//               className="text-yellow-400 text-xl"
//             />
//           )
//         )}
//       </div>

//       {/* Review */}
//       <p className="text-gray-600 text-center leading-7 italic mb-6">
//         "{review}"
//       </p>

//       {/* Customer Name */}
//       <h3 className="text-center text-xl font-bold text-gray-800">
//         {name}
//       </h3>

//       <p className="text-center text-gray-500 mt-1">
//         Happy Traveler
//       </p>
//     </div>
//   );
// }

import { FaStar, FaRegStar, FaUserCircle } from "react-icons/fa";

export default function ReviewCard({
  name,
  review,
  rating = 5,
}) {
  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-6">
      {/* User Icon */}
      <div className="flex justify-center mb-4">
        <FaUserCircle className="text-6xl text-blue-600" />
      </div>

      {/* Rating */}
      <div className="flex justify-center mb-4">
        {[...Array(5)].map((_, index) =>
          index < rating ? (
            <FaStar
              key={index}
              className="text-yellow-400 text-xl"
            />
          ) : (
            <FaRegStar
              key={index}
              className="text-yellow-400 text-xl"
            />
          )
        )}
      </div>

      {/* Review */}
      <p className="text-gray-600 text-center leading-7 italic mb-6">
        "{review ?? "Amazing experience!"}"
      </p>

      {/* Customer Name */}
      <h3 className="text-center text-xl font-bold text-gray-800">
        {name}
      </h3>

      <p className="text-center text-gray-500 mt-1">
        Happy Traveler
      </p>
    </div>
  );
}