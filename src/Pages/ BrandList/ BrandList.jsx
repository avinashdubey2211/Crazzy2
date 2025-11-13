
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { API_URLS } from "../../config/ApiUrl";
// import { BaseUrl, Token } from "../../config/Url";

// const BrandList = () => {
//   const [brands, setBrands] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchBrands = async () => {
//       try {
//         const response = await axios.get(`${BaseUrl}${API_URLS.brand}`, {
//           headers: {
//             Authorization: Token,
//             "Content-Type": "application/json",
//           },
//           withCredentials: false,
//         });

//         setBrands(response.data?.data || response.data || []);
//       } catch (error) {
//         console.log("Error fetching brands:", error);
//         setError(error.response?.data?.message || "Failed to fetch brands");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBrands();
//   }, []);

//   if (loading)
//     return <p className="text-center mt-10 text-gray-600">Loading...</p>;

//   if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <h1 className="text-3xl font-bold text-center text-orange-600 mb-6">
//         Brand List
//       </h1>

//       <div className="max-w-4xl mx-auto grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
//         {brands.map((data, index) => (
//           <div
//             key={index}
//             className="bg-white shadow-md rounded-xl p-4 text-center hover:shadow-lg transition"
//           >
//             <img
//               src={data.image}
//               // alt={data.brand_name || "Brand Image"}
//               className="w-full h-40 object-contain mb-2"
//             />
//             <h2 className=" text-lg font-semibold text-gray-800">{data.brand_name}</h2>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BrandList;


import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { API_URLS } from "../../config/ApiUrl";
import { BaseUrl, Token } from "../../config/Url";
import { ChevronLeft, ChevronRight } from "lucide-react";

const BrandList = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await axios.get(`${BaseUrl}${API_URLS.brand}`, {
          headers: {
            Authorization: Token,
            "Content-Type": "application/json",
          },
          withCredentials: false,
        });

        setBrands(response.data?.data || response.data || []);
      } catch (error) {
        console.log("Error fetching brands:", error);
        setError(error.response?.data?.message || "Failed to fetch brands");
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading...</p>;

  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6 relative">
      <h1 className="text-3xl font-bold text-center text-orange-600 mb-6">
        Brand List
      </h1>

      {/* Left Scroll Button */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-orange-500 text-white p-2 rounded-full shadow-md hover:bg-orange-600"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Scroll Container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto space-x-4 scrollbar-hide scroll-smooth px-12"
      >
        {brands.map((data, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-4 text-center min-w-[220px] flex-shrink-0 hover:shadow-lg transition"
          >
            <img
              src={data.image}
              className="w-full h-40 object-contain mb-2"
              alt={data.brand_name}
            />
            <h2 className="text-lg font-semibold text-gray-800">
              {data.brand_name}
            </h2>
          </div>
        ))}
      </div>

      {/* Right Scroll Button */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-orange-500 text-white p-2 rounded-full shadow-md hover:bg-orange-600"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

export default BrandList;
