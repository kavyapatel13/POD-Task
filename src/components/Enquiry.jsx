

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaPhoneAlt, FaPaperPlane } from "react-icons/fa";

// export default function Enquiry({ buttonText, contactNumber }) {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     destination: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     alert("✅ Your enquiry has been sent successfully!");

//     console.log(formData);

//     setFormData({
//       name: "",
//       email: "",
//       phone: "",
//       destination: "",
//       message: "",
//     });

//     // Navigate to Home (or another page)
//     navigate("/");
//   };

//   return (
//     <section id="enquiry" className="py-20 bg-blue-50">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="text-center mb-12">
//           <p className="text-blue-600 uppercase tracking-widest font-semibold">
//             Contact Us
//           </p>

//           <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">
//             Plan Your Dream Vacation
//           </h2>

//           <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
//             Fill out the enquiry form and our travel experts will contact you
//             shortly with the best travel packages.
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           <div>
//             <h3 className="text-3xl font-bold text-gray-800 mb-6">
//               Why Wait?
//             </h3>

//             <p className="text-gray-600 leading-8 mb-8">
//               Our experienced travel consultants are ready to help you find the
//               perfect destination at the best price.
//             </p>

//             <div className="bg-white p-6 rounded-2xl shadow-lg">
//               <h4 className="text-xl font-semibold mb-3">
//                 📞 Call Us Now
//               </h4>

//               <p className="text-gray-600 mb-6">
//                 Speak directly with our travel experts.
//               </p>

//               <a
//                 href={`tel:${contactNumber}`}
//                 className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full transition duration-300"
//               >
//                 <FaPhoneAlt />
//                 {contactNumber}
//               </a>
//             </div>
//           </div>

//           <form
//             onSubmit={handleSubmit}
//             className="bg-white shadow-xl rounded-3xl p-8"
//           >
//             <div className="grid gap-5">
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Full Name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//                 className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />

//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email Address"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//                 className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />

//               <input
//                 type="tel"
//                 name="phone"
//                 placeholder="Phone Number"
//                 pattern="[0-9]{10}"
//                 title="Please enter a valid 10-digit phone number"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 required
//                 className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />

//               <input
//                 type="text"
//                 name="destination"
//                 placeholder="Preferred Destination"
//                 value={formData.destination}
//                 onChange={handleChange}
//                 required
//                 className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />

//               <textarea
//                 name="message"
//                 rows="5"
//                 placeholder="Write your message..."
//                 value={formData.message}
//                 onChange={handleChange}
//                 required
//                 className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />

//               <button
//                 type="submit"
//                 className="bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold text-lg transition duration-300 flex items-center justify-center gap-2"
//               >
//                 <FaPaperPlane />
//                 {buttonText}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPhoneAlt, FaPaperPlane } from "react-icons/fa";

import Header from "./Header";
import Footer from "./Footer";

export default function Enquiry({
  agencyName,
  buttonText,
  contactNumber,
}) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("✅ Your enquiry has been sent successfully!");

    console.log(formData);

    setFormData({
      name: "",
      email: "",
      phone: "",
      destination: "",
      message: "",
    });

    navigate("/");
  };

  return (
    <>
      {/* <Header agencyName={agencyName} /> */}

      <section className="py-20 bg-blue-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-12">
            <p className="text-blue-600 uppercase tracking-widest font-semibold">
              Contact Us
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">
              Plan Your Dream Vacation
            </h2>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Fill out the enquiry form and our travel experts will contact you
              shortly with the best travel packages.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div>
              <h3 className="text-3xl font-bold text-gray-800 mb-6">
                Why Wait?
              </h3>

              <p className="text-gray-600 leading-8 mb-8">
                Our experienced travel consultants are ready to help you find
                the perfect destination at the best price.
              </p>

              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h4 className="text-xl font-semibold mb-3">
                  📞 Call Us Now
                </h4>

                <p className="text-gray-600 mb-6">
                  Speak directly with our travel experts.
                </p>

                <a
                  href={`tel:${contactNumber}`}
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full transition duration-300"
                >
                  <FaPhoneAlt />
                  9876543210
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="bg-white shadow-xl rounded-3xl p-8"
            >
              <div className="grid gap-5">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  pattern="[0-9]{10}"
                  title="Please enter a valid 10-digit phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                  type="text"
                  name="destination"
                  placeholder="Preferred Destination"
                  value={formData.destination}
                  onChange={handleChange}
                  required
                  className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold text-lg transition duration-300 flex items-center justify-center gap-2"
                >
                  <FaPaperPlane />
                  {buttonText}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* <Footer
        agencyName={agencyName}
        contactNumber={contactNumber}
      /> */}
    </>
  );
}