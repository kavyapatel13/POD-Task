import Header from "../components/Header";
import Hero from "../components/Hero";
import PopularDestinations from "../components/PopularDestinations";
import TourPackages from "../components/TourPackages";
import WhyTravel from "../components/WhyTravel";
import Reviews from "../components/Reviews";
import Enquiry from "../components/Enquiry";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <PopularDestinations />
        <TourPackages />
        <WhyTravel />
        <Reviews />
        <Enquiry />
      </main>

      <Footer />
    </>
  );
}