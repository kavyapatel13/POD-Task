import Header from "../components/Header";
import Hero from "../components/Hero";
import PopularDestinations from "../components/PopularDestinations";
import Enquiry from "../components/Enquiry";
import Footer from "../components/Footer";

import TourPackages from "./TourPackages";
import WhyChooseUs from "./WhyChooseUs";
import Reviews from "./Reviews";

const Home = ({ data }) => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* <Header agencyName={data.agencyName} /> */}

      <Hero
        heroTitle={data.heroTitle}
        enquiryButtonText={data.enquiryButtonText}
      />

      <PopularDestinations destinations={data.destinations} />

      <TourPackages packages={data.packages} />

      <WhyChooseUs />

      <Reviews reviews={data.reviews} />

      <Enquiry
        buttonText={data.enquiryButtonText}
        contactNumber={data.contactNumber}
      />

      {/* <Footer
        agencyName={data.agencyName}
        contactNumber={data.contactNumber}
      /> */}
    </div>
  );
};

export default Home;