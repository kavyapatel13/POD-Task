

// import DestinationCard from "./DestinationCard";

// export default function PopularDestinations({ destinations }) {
//   return (
//     <section id="destinations" className="py-14 md:py-20 bg-gray-100">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
//         {/* Section Heading */}
//         <div className="text-center mb-10 md:mb-12">
//           <p className="text-blue-600 font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm">
//             Explore The World
//           </p>

//           <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mt-2">
//             Popular Destinations
//           </h2>

//           <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-7">
//             Discover our most loved travel destinations with affordable
//             packages, luxury stays, and unforgettable experiences.
//           </p>
//         </div>

//         {/* Destination Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
//           {destinations.map((item) => (
//             <DestinationCard
//               key={item.id}
//               image={item.image}
//               destination={item.destination}
//               country={item.country}
//               price={item.price}
//               duration={item.duration}
//             />
//           ))}
//         </div>

//         {/* Call To Action */}
//         <div className="text-center mt-10 md:mt-14">
//           <a
//             href="#packages"
//             className="inline-flex items-center justify-center w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-full text-base sm:text-lg font-semibold transition duration-300"
//           >
//             View All Packages
//           </a>
//         </div>

//       </div>
//     </section>
//   );
// }

import { Link } from "react-router-dom";
import DestinationCard from "./DestinationCard";

export default function PopularDestinations({ destinations }) {
  return (
    <section className="py-14 md:py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center mb-10 md:mb-12">
          <p className="text-blue-600 font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm">
            Explore The World
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mt-2">
            Popular Destinations
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-7">
            Discover our most loved travel destinations with affordable
            packages, luxury stays, and unforgettable experiences.
          </p>
        </div>

        {/* Destination Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {destinations.map((item) => (
  <DestinationCard
    key={item.id}
    image={item.image}
    destination={item.destination}
    country={item.country}
    price={item.price}
    duration={item.duration}
  />
))}
        </div>

        {/* Call To Action */}
        <div className="text-center mt-10 md:mt-14">
          <Link
            to="/packages"
            className="inline-flex items-center justify-center w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-full text-base sm:text-lg font-semibold transition duration-300"
          >
            View All Packages
          </Link>
        </div>

      </div>
    </section>
  );
}