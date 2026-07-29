// import PackageCard from "./PackageCard";

// export default function TourPackages({ packages }) {
//   return (
//     <section id="packages" className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Section Header */}
//         <div className="text-center mb-14">
//           <p className="text-blue-600 font-semibold uppercase tracking-widest">
//             Best Travel Deals
//           </p>

//           <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">
//             Our Tour Packages
//           </h2>

//           <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
//             Choose from our carefully crafted tour packages designed to give
//             you unforgettable experiences at the best prices.
//           </p>
//         </div>

//         {/* Package Cards */}
//         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
//           {packages.map((item) => (
//             <PackageCard
//               key={item.id}
//               image={item.image}
//               destination={item.destination}
//               price={item.price}
//               duration={item.duration}
//               description={item.description}
//               offer={item.offer}
//             />
//           ))}
//         </div>

//         {/* Bottom CTA */}
//         <div className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-10 text-center text-white shadow-xl">
//           <h3 className="text-3xl font-bold mb-4">
//             Ready for Your Next Adventure?
//           </h3>

//           <p className="text-lg mb-8 max-w-2xl mx-auto">
//             Book your dream vacation today and enjoy exclusive discounts,
//             premium accommodations, and unforgettable travel experiences.
//           </p>

//           <a
//             href="#enquiry"
//             className="inline-block bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold text-lg transition duration-300"
//           >
//             Book Your Trip Now
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

import { Link } from "react-router-dom";
import PackageCard from "../components/PackageCard";

export default function TourPackages({ packages }) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-blue-600 font-semibold uppercase tracking-widest">
            Best Travel Deals
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">
            Our Tour Packages
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Choose from our carefully crafted tour packages designed to give
            you unforgettable experiences at the best prices.
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {packages?.map((item) => (
            <PackageCard
              key={item.id}
              image={item.image}
              destination={item.destination}
              price={item.price}
              duration={item.duration}
              description={item.description}
              offer={item.offer}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-10 text-center text-white shadow-xl">
          <h3 className="text-3xl font-bold mb-4">
            Ready for Your Next Adventure?
          </h3>

          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Book your dream vacation today and enjoy exclusive discounts,
            premium accommodations, and unforgettable travel experiences.
          </p>

          <Link
            to="/enquiry"
            className="inline-block bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold text-lg transition duration-300"
          >
            Book Your Trip Now
          </Link>
        </div>
      </div>
    </section>
  );
}