import { useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import PopularDestinations from "./components/PopularDestinations";
import TourPackages from "./components/TourPackages";
import WhyChooseUs from "./components/WhyChooseUs";
import Reviews from "./components/Reviews";
import Enquiry from "./components/Enquiry";
import Footer from "./components/Footer";
import AdminPanel from "./components/AdminPanel";

import { websiteData } from "./data";

function App() {
  const [data, setData] = useState(websiteData);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <Header agencyName={data.agencyName} />

      {/* Hero Section */}
      <Hero
        heroTitle={data.heroTitle}
        enquiryButtonText={data.enquiryButtonText}
      />

      {/* Popular Destinations */}
      <PopularDestinations destinations={data.destinations} />

      {/* Tour Packages */}
      <TourPackages packages={data.packages} />

      {/* Why Travel With Us */}
      <WhyChooseUs />

      {/* Customer Reviews */}
      <Reviews reviews={data.reviews} />

      {/* Enquiry Section */}
      <Enquiry
        buttonText={data.enquiryButtonText}
        contactNumber={data.contactNumber}
      />

      {/* Footer */}
      <Footer
        agencyName={data.agencyName}
        contactNumber={data.contactNumber}
      />

      {/* Admin Panel */}
      <AdminPanel data={data} setData={setData} />
    </div>
  );
}

export default App;