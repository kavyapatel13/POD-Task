import { Link } from "react-router-dom";

export default function Hero({ heroTitle, enquiryButtonText }) {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl text-white">
          <p className="uppercase tracking-widest text-orange-400 font-semibold mb-4">
            Your Dream Vacation Starts Here
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            {heroTitle}
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-8">
            Discover breathtaking destinations, affordable tour packages,
            unforgettable experiences, and create memories that last a lifetime.
          </p>

          <div className="flex flex-wrap gap-4">
            {/* Book Now Button */}
            <Link
              to="/enquiry"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition duration-300"
            >
              {enquiryButtonText}
            </Link>

            {/* Explore Packages */}
            <Link
              to="/packages"
              className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-full text-lg font-semibold transition duration-300"
            >
              Explore Packages
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}