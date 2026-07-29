import DestinationCard from "../components/DestinationCard";

export default function Destinations({ destinations }) {
    return (
        <section className="py-16 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-6">
                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800">
                        Popular Destinations
                    </h2>
                    <p className="text-gray-600 mt-3">
                        Explore our handpicked travel destinations around the world.
                    </p>
                </div>

                {/* Destination Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {destinations.map((place) => (
                        <DestinationCard
                            key={place.id}
                            image={place.image}
                            destination={place.destination}
                            country={place.country}
                            price={place.price}
                            duration={place.duration}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}