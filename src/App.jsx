

// import { useState } from "react";
// import { Routes, Route } from "react-router-dom";

// import Home from "./pages/Home";
// import Admin from "./pages/Admin";

// import { websiteData } from "./data";

// function App() {
//   const [data, setData] = useState(websiteData);

//   return (
//     <Routes>
//       <Route path="/" element={<Home data={data} />} />

//       <Route
//         path="/admin"
//         element={<Admin data={data} setData={setData} />}
//       />
//     </Routes>
//   );
// }

// export default App;


import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import TourPackages from "./pages/TourPackages";
import Reviews from "./pages/Reviews";
import WhyChooseUs from "./pages/WhyChooseUs";
// import Admin from "./pages/Admin";



import { websiteData } from "./data";
import Enquiry from "./components/Enquiry";

function App() {
  const [data, setData] = useState(websiteData);

  return (
    <>
      {/* Header */}
      <Header />

      {/* Routes */}
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home data={data} />} />

        {/* Destinations */}
        <Route
  path="/destinations"
  element={<Destinations destinations={data.destinations} />}
/>

        {/* Tour Packages */}
        <Route
          path="/packages"
          element={<TourPackages packages={data.packages} />}
        />

        {/* Reviews */}
        <Route
          path="/reviews"
          element={<Reviews reviews={data.reviews} />}
        />

        {/* Why Choose Us */}
        <Route
          path="/why-us"
          element={<WhyChooseUs />}
        />

        {/* Admin
        <Route
          path="/admin"
          element={<Admin data={data} setData={setData} />}
        /> */}


        
        {/* Contact */}
        <Route
          path="/enquiry"
          element={<Enquiry />}
        />

      </Routes>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;