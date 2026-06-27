import DestinationCard from "./DestinationCard";

export default function PopularDestinations({ destinations }) {
  return (
    <section id="destinations" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold uppercase tracking-widest">
            Explore The World
          </p>

          <h2 className="text-4xl font-bold text-gray-800 mt-2">
            Popular Destinations
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Discover our most loved travel destinations with affordable
            packages, luxury stays, and unforgettable experiences.
          </p>
        </div>

        {/* Destination Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
        <div className="text-center mt-14">
          <a
            href="#packages"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition duration-300"
          >
            View All Packages
          </a>
        </div>

      </div>
    </section>
  );
}