// import {
//   FaGlobeAsia,
//   FaHeadset,
//   FaMoneyBillWave,
//   FaShieldAlt,
// } from "react-icons/fa";

// export default function WhyChooseUs() {
//   const features = [
//     {
//       id: 1,
//       icon: <FaGlobeAsia className="text-5xl text-blue-600" />,
//       title: "Amazing Destinations",
//       description:
//         "Explore hand-picked destinations across the world with carefully planned itineraries.",
//     },
//     {
//       id: 2,
//       icon: <FaMoneyBillWave className="text-5xl text-green-600" />,
//       title: "Affordable Packages",
//       description:
//         "Get the best travel deals with transparent pricing and no hidden charges.",
//     },
//     {
//       id: 3,
//       icon: <FaHeadset className="text-5xl text-orange-500" />,
//       title: "24/7 Customer Support",
//       description:
//         "Our travel experts are available anytime to assist you before and during your trip.",
//     },
//     {
//       id: 4,
//       icon: <FaShieldAlt className="text-5xl text-red-500" />,
//       title: "Safe & Trusted",
//       description:
//         "Travel with confidence through our secure booking process and trusted travel partners.",
//     },
//   ];

//   return (
//     <section id="why-us" className="py-20 bg-gray-100">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Section Heading */}
//         <div className="text-center mb-14">
//           <p className="text-blue-600 uppercase font-semibold tracking-widest">
//             Why Choose Us
//           </p>

//           <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">
//             Travel Smarter With Us
//           </h2>

//           <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
//             We provide memorable travel experiences with affordable prices,
//             trusted services, and dedicated support from start to finish.
//           </p>
//         </div>

//         {/* Feature Cards */}
//         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
//           {features.map((feature) => (
//             <div
//               key={feature.id}
//               className="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
//             >
//               <div className="flex justify-center mb-6">
//                 {feature.icon}
//               </div>

//               <h3 className="text-2xl font-semibold text-gray-800 mb-4">
//                 {feature.title}
//               </h3>

//               <p className="text-gray-600 leading-7">
//                 {feature.description}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* CTA Section */}
//         <div className="mt-16 bg-blue-600 rounded-3xl p-10 text-center text-white">
//           <h3 className="text-3xl md:text-4xl font-bold mb-4">
//             Ready to Explore the World?
//           </h3>

//           <p className="max-w-2xl mx-auto text-lg mb-8">
//             Start planning your next vacation today with our exclusive travel
//             packages and special offers.
//           </p>

//           <a
//             href="#enquiry"
//             className="inline-block bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full text-lg font-semibold transition duration-300"
//           >
//             Start Your Journey
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

import { Link } from "react-router-dom";
import {
  FaGlobeAsia,
  FaHeadset,
  FaMoneyBillWave,
  FaShieldAlt,
} from "react-icons/fa";

export default function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: <FaGlobeAsia className="text-5xl text-blue-600" />,
      title: "Amazing Destinations",
      description:
        "Explore hand-picked destinations across the world with carefully planned itineraries.",
    },
    {
      id: 2,
      icon: <FaMoneyBillWave className="text-5xl text-green-600" />,
      title: "Affordable Packages",
      description:
        "Get the best travel deals with transparent pricing and no hidden charges.",
    },
    {
      id: 3,
      icon: <FaHeadset className="text-5xl text-orange-500" />,
      title: "24/7 Customer Support",
      description:
        "Our travel experts are available anytime to assist you before and during your trip.",
    },
    {
      id: 4,
      icon: <FaShieldAlt className="text-5xl text-red-500" />,
      title: "Safe & Trusted",
      description:
        "Travel with confidence through our secure booking process and trusted travel partners.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-blue-600 uppercase font-semibold tracking-widest">
            Why Choose Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">
            Travel Smarter With Us
          </h2>

          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            We provide memorable travel experiences with affordable prices,
            trusted services, and dedicated support from start to finish.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex justify-center mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-blue-600 rounded-3xl p-10 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Explore the World?
          </h3>

          <p className="max-w-2xl mx-auto text-lg mb-8">
            Start planning your next vacation today with our exclusive travel
            packages and special offers.
          </p>

          <Link
            to="/"
            className="inline-block bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full text-lg font-semibold transition duration-300"
          >
            Start Your Journey
          </Link>
        </div>
      </div>
    </section>
  );
}