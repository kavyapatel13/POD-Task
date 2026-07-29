// import ReviewCard from "./ReviewCard";

// export default function Reviews({ reviews }) {
//   return (
//     <section id="reviews" className="py-20 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Section Heading */}
//         <div className="text-center mb-14">
//           <p className="text-blue-600 uppercase tracking-widest font-semibold">
//             Testimonials
//           </p>

//           <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">
//             What Our Customers Say
//           </h2>

//           <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
//             We take pride in creating unforgettable travel experiences.
//             Here's what our happy travelers have to say about their journey
//             with us.
//           </p>
//         </div>

//         {/* Review Cards */}
//         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//           {reviews.map((item) => (
//             <ReviewCard
//               key={item.id}
//               name={item.name}
//               review={item.review}
//               rating={item.rating}
//             />
//           ))}
//         </div>

//         {/* Bottom CTA */}
//         <div className="mt-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-10 text-center text-white shadow-xl">
//           <h3 className="text-3xl md:text-4xl font-bold mb-4">
//             Ready to Create Your Own Travel Story?
//           </h3>

//           <p className="text-lg max-w-2xl mx-auto mb-8">
//             Join thousands of satisfied travelers and book your next adventure
//             with us today.
//           </p>

//           <a
//             href="#enquiry"
//             className="inline-block bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold transition duration-300"
//           >
//             Book Your Dream Trip
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

import { Link } from "react-router-dom";
import ReviewCard from "../components/ReviewCard";

export default function Reviews({ reviews }) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-blue-600 uppercase tracking-widest font-semibold">
            Testimonials
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">
            What Our Customers Say
          </h2>

          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            We take pride in creating unforgettable travel experiences.
            Here's what our happy travelers have to say about their journey
            with us.
          </p>
        </div>

        {/* Review Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reviews?.map((item) => (
            <ReviewCard
              key={item.id}
              name={item.name}
              review={item.review}
              rating={item.rating}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-10 text-center text-white shadow-xl">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Create Your Own Travel Story?
          </h3>

          <p className="text-lg max-w-2xl mx-auto mb-8">
            Join thousands of satisfied travelers and book your next adventure
            with us today.
          </p>

          <Link
            to="/enquiry"
            className="inline-block bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold transition duration-300"
          >
            Book Your Dream Trip
          </Link>
        </div>
      </div>
    </section>
  );
}