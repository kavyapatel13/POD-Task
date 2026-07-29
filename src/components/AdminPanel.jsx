// import { useState } from "react";

// export default function AdminPanel({ data, setData }) {
//   const [open, setOpen] = useState(false);

//   const handleChange = (field, value) => {
//     setData({
//       ...data,
//       [field]: value,
//     });
//   };

//   const handleDestination = (field, value) => {
//     const updated = [...data.destinations];
//     updated[0] = {
//       ...updated[0],
//       [field]: value,
//     };

//     setData({
//       ...data,
//       destinations: updated,
//     });
//   };

//   const handlePackage = (field, value) => {
//     const updated = [...data.packages];
//     updated[0] = {
//       ...updated[0],
//       [field]: value,
//     };

//     setData({
//       ...data,
//       packages: updated,
//     });
//   };

//   const handleReview = (value) => {
//     const updated = [...data.reviews];
//     updated[0] = {
//       ...updated[0],
//       review: value,
//     };

//     setData({
//       ...data,
//       reviews: updated,
//     });
//   };

//   return (
//     <>
//       {/* Floating Button */}
//       <button
//         onClick={() => setOpen(!open)}
//         className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full shadow-xl z-50"
//       >
//         {open ? "Close Admin" : "Admin Panel"}
//       </button>

//       {open && (
//         <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-40">
//           <div className="bg-white w-11/12 max-w-3xl rounded-3xl shadow-2xl p-8 max-h-[90vh] overflow-y-auto">

//             <h2 className="text-3xl font-bold text-center mb-8">
//               Travel Agency Admin Panel
//             </h2>

//             {/* Agency */}
//             <div className="mb-6">
//               <label className="font-semibold">Agency Name</label>
//               <input
//                 type="text"
//                 value={data.agencyName}
//                 onChange={(e) =>
//                   handleChange("agencyName", e.target.value)
//                 }
//                 className="w-full border rounded-lg p-3 mt-2"
//               />
//             </div>

//             {/* Hero */}
//             <div className="mb-6">
//               <label className="font-semibold">Hero Title</label>
//               <input
//                 type="text"
//                 value={data.heroTitle}
//                 onChange={(e) =>
//                   handleChange("heroTitle", e.target.value)
//                 }
//                 className="w-full border rounded-lg p-3 mt-2"
//               />
//             </div>

//             {/* Destination */}
//             <div className="mb-6">
//               <label className="font-semibold">Destination Name</label>
//               <input
//                 type="text"
//                 value={data.destinations[0].destination}
//                 onChange={(e) =>
//                   handleDestination("destination", e.target.value)
//                 }
//                 className="w-full border rounded-lg p-3 mt-2"
//               />
//             </div>

//             {/* Package Price */}
//             <div className="mb-6">
//               <label className="font-semibold">Package Price</label>
//               <input
//                 type="text"
//                 value={data.packages[0].price}
//                 onChange={(e) =>
//                   handlePackage("price", e.target.value)
//                 }
//                 className="w-full border rounded-lg p-3 mt-2"
//               />
//             </div>

//             {/* Duration */}
//             <div className="mb-6">
//               <label className="font-semibold">Trip Duration</label>
//               <input
//                 type="text"
//                 value={data.packages[0].duration}
//                 onChange={(e) =>
//                   handlePackage("duration", e.target.value)
//                 }
//                 className="w-full border rounded-lg p-3 mt-2"
//               />
//             </div>

//             {/* Description */}
//             <div className="mb-6">
//               <label className="font-semibold">
//                 Package Description
//               </label>

//               <textarea
//                 rows="4"
//                 value={data.packages[0].description}
//                 onChange={(e) =>
//                   handlePackage("description", e.target.value)
//                 }
//                 className="w-full border rounded-lg p-3 mt-2"
//               />
//             </div>

//             {/* Offer */}
//             <div className="mb-6">
//               <label className="font-semibold">Offer Text</label>
//               <input
//                 type="text"
//                 value={data.packages[0].offer}
//                 onChange={(e) =>
//                   handlePackage("offer", e.target.value)
//                 }
//                 className="w-full border rounded-lg p-3 mt-2"
//               />
//             </div>

//             {/* Review */}
//             <div className="mb-6">
//               <label className="font-semibold">Review Text</label>

//               <textarea
//                 rows="3"
//                 value={data.reviews[0].review}
//                 onChange={(e) => handleReview(e.target.value)}
//                 className="w-full border rounded-lg p-3 mt-2"
//               />
//             </div>

//             {/* Button Text */}
//             <div className="mb-6">
//               <label className="font-semibold">
//                 Enquiry Button Text
//               </label>

//               <input
//                 type="text"
//                 value={data.enquiryButtonText}
//                 onChange={(e) =>
//                   handleChange(
//                     "enquiryButtonText",
//                     e.target.value
//                   )
//                 }
//                 className="w-full border rounded-lg p-3 mt-2"
//               />
//             </div>

//             {/* Contact */}
//             <div className="mb-8">
//               <label className="font-semibold">
//                 Contact Number
//               </label>

//               <input
//                 type="text"
//                 value={data.contactNumber}
//                 onChange={(e) =>
//                   handleChange(
//                     "contactNumber",
//                     e.target.value
//                   )
//                 }
//                 className="w-full border rounded-lg p-3 mt-2"
//               />
//             </div>

//             <button
//               onClick={() => setOpen(false)}
//               className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-lg font-semibold"
//             >
//               Save Changes
//             </button>

//           </div>
//         </div>
//       )}
//     </>
//   );
// }