// import React, { useEffect, useState } from "react";

// const BannerSlider = () => {
//   const [current, setCurrent] = useState(0);

//   const data = [
//     {
//       id: 8,
//       slider_section: "3",
//       text_shape_icon: null,
//       text_icon: null,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/slider/Samsung-Galaxy-Z-Flip-7-FE-Galaxy-AI-own-now-at-2500-month-W.webp",
//       main_title: "Samsung Galaxy Z Flip7 FE",
//       description: "Buy Now",
//       button_name: "Buy Now",
//       link: "/",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//     {
//       id: 9,
//       slider_section: "1",
//       text_shape_icon: null,
//       text_icon: null,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/slider/Samsung-Galaxy-Z-Fold-7-Galaxy-AI-own-now-at-4862-month-W.webp",
//       main_title: "Samsung Galaxy Z Fold7",
//       description: "Buy Now",
//       button_name: "Buy Now",
//       link: "https://www.crazzyhub.com/products/3972/7906/samsung-galaxy-z-fold7-5g",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//     {
//       id: 12,
//       slider_section: "1",
//       text_shape_icon: null,
//       text_icon: null,
//       image: "https://crazzyhub.s3.amazonaws.com/media/slider/redmi-15-w.webp",
//       main_title: "Redmi 15 5G",
//       description: "Buy Now",
//       button_name: "Buy Now",
//       link: "https://www.crazzyhub.com/products/3980/7959/redmi-15-5g",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//     {
//       id: 14,
//       slider_section: "1",
//       text_shape_icon: null,
//       text_icon: null,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/slider/Samsung-Galaxy-A17-5G-FInd-anything-instantly-W.webp",
//       main_title: "Samsung Galaxy A17 5G",
//       description: "Buy Now",
//       button_name: "Buy Now",
//       link: "https://www.crazzyhub.com/products/3970/7897/samsung-galaxy-a17-5g",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//     {
//       id: 31,
//       slider_section: "1",
//       text_shape_icon: null,
//       text_icon: null,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/slider/Apple-Iphone-new-launch-wb.webp",
//       main_title: "Apple iPhone 17 Series Available Now",
//       description: "Apple iPhone 17 Series Available Now",
//       button_name: "Shop Now",
//       link: "https://www.crazzyhub.com/products/4050/8288/apple-iphone-17",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//     {
//       id: 34,
//       slider_section: "2",
//       text_shape_icon: null,
//       text_icon: null,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/slider/samsung-s25-ultra-offers-67f91953dcc27.webp",
//       main_title: "Samsung S25 Series Offer",
//       description: "Samsung S25 Series Offer",
//       button_name: "Shop Now",
//       link: "https://www.crazzyhub.com/products/3922/7670/samsung-galaxy-s25-ultra-5g",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//     {
//       id: 35,
//       slider_section: "6",
//       text_shape_icon: null,
//       text_icon: null,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/slider/vivo-v60e-200-MP-Available-Now-W.webp",
//       main_title: "VIVO V60e Available Now",
//       description: "VIVO V60e Available Now",
//       button_name: "Shop Now",
//       link: "https://www.crazzyhub.com/products/4169/8721/vivo-v60e-5g",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//     {
//       id: 40,
//       slider_section: "1",
//       text_shape_icon: null,
//       text_icon: null,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/slider/Google-Pixel-10-available-w.webp",
//       main_title: "Google Pixel 10",
//       description: "Buy Now",
//       button_name: "Shop Now",
//       link: "https://www.crazzyhub.com/products/3944/7775/vivo-v50e-5g",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//     {
//       id: 41,
//       slider_section: "2",
//       text_shape_icon: null,
//       text_icon: null,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/slider/Redmi-A5-Available-Now-at-Poorvika-67ff57af6fd40.webp",
//       main_title: "Redmi A5",
//       description: "Coming Soon",
//       button_name: "Shop Now",
//       link: "https://www.crazzyhub.com/products/3951/7800/redmi-a5",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//     {
//       id: 42,
//       slider_section: "3",
//       text_shape_icon: null,
//       text_icon: null,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/slider/Samsung-Galaxy-Tab-S10-FE-Series-67f111fc76246.webp",
//       main_title: "Samsung Galaxy Tab S10 FE",
//       description: "Prebook Now ",
//       button_name: "Shop Now",
//       link: "/",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//     {
//       id: 49,
//       slider_section: "1",
//       text_shape_icon: null,
//       text_icon: null,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/slider/Oppo-F31-Seies-5G-Durable-Champion-Available-Now-W.webp",
//       main_title: "OPPO F31 Series",
//       description: "OPPO F31 Series Available",
//       button_name: "Shop Now",
//       link: "/",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//     {
//       id: 50,
//       slider_section: "1",
//       text_shape_icon: null,
//       text_icon: null,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/slider/Realme-15T-Web-banner2-New_1.webp",
//       main_title: "Realme 15T Available Now",
//       description: "Realme 15T Available Now",
//       button_name: "Shop Now",
//       link: "https://www.crazzyhub.com/products/4004/8098/realme-15t-5g",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//     {
//       id: 51,
//       slider_section: "1",
//       text_shape_icon: null,
//       text_icon: null,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/slider/iPhone-17-PRO-Pre-order-Now-available-from-19-september.webp",
//       main_title: "Apple iPhone 17 Pro Pre-Order",
//       description: "Apple iPhone 17 Pro Pre-Order",
//       button_name: "Buy Now",
//       link: "https://www.crazzyhub.com/products/4051/8298/apple-iphone-17-pro",
//       is_active_for_user: true,
//       store: 1,
//       category: 28,
//     },
//   ];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % data.length);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, [data.length]);

//   return (
//     <div className="relative w-full   overflow-hidden rounded-none shadow-lg m-0 p-0">
//       {/* Slider Container */}
//       <div
//         className="flex transition-transform duration-700 ease-in-out"
//         style={{ transform: `translateX(-${current * 100}%)` }}
//       >
//         {data.map((item) => (
//           <div key={item.id} className="w-full flex-shrink-0 relative">
//             <img
//               src={item.image}
//               alt={item.main_title}
//               className="w-full h-[60vh] object-cover"
//             />
            
//           </div>
//         ))}
//       </div>

//       {/* Manual Scroll Buttons */}
//       <button
//         onClick={() =>
//           setCurrent((prev) => (prev === 0 ? data.length - 1 : prev - 1))
//         }
//         className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
//       >
//         ❮
//       </button>
//       <button
//         onClick={() => setCurrent((prev) => (prev + 1) % data.length)}
//         className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
//       >
//         ❯
//       </button>

//       {/* Dots Indicator */}
//       <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
//         {data.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrent(index)}
//             className={`w-3 h-3 rounded-full ${
//               current === index ? "bg-orange-500" : "bg-red-600"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BannerSlider;


// import React, { useEffect, useState, useRef } from "react";
// import axios from "axios";
// import { API_URLS } from "../../config/ApiUrl";
// import { BaseUrl, Token } from "../../config/Url";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// const BannerSlider = () => {
//    const [brands, setBrands] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const scrollRef = useRef(null);
//     const animationRef = useRef(null);
//     const isHovered = useRef(false);

//   useEffect(() => {
//     const fetchBrands = async () => {
//       try {
//         const response = await axios.get(`${BaseUrl}${API_URLS.Slider}`, {
//           headers: {
//             Authorization: Token,
//             "Content-Type": "application/json",
//           },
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


  
//     useEffect(() => {
//       animationRef.current = requestAnimationFrame(autoScroll);
//       return () => cancelAnimationFrame(animationRef.current);
//     }, [brands]);
  
//     if (loading)
//       return <p className="text-center mt-10 text-gray-600">Loading...</p>;
//     if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  
//   return (
//     <div className="relative w-full   overflow-hidden rounded-none shadow-lg m-0 p-0">
//       {/* Slider Container */}
//       <div
//         className="flex transition-transform duration-700 ease-in-out"
//         style={{ transform: `translateX(-${current * 100}%)` }}
//       >
//         {data.map((item) => (
//           <div key={item.id} className="w-full flex-shrink-0 relative">
//             <img
//               src={item.image}
//               alt={item.main_title}
//               className="w-full h-[60vh] object-cover"
//             />
//           </div>
//         ))}
//       </div>

//       {/* Manual Scroll Buttons */}
//       <button
//         onClick={() =>
//           setCurrent((prev) => (prev === 0 ? data.length - 1 : prev - 1))
//         }
//         className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
//       >
//         ❮
//       </button>
//       <button
//         onClick={() => setCurrent((prev) => (prev + 1) % data.length)}
//         className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
//       >
//         ❯
//       </button>

//       {/* Dots Indicator */}
//       <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
//         {data.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrent(index)}
//             className={`w-3 h-3 rounded-full ${
//               current === index ? "bg-orange-500" : "bg-red-600"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BannerSlider;


// import React, { useEffect, useState, useRef } from "react";
// import axios from "axios";
// import { API_URLS } from "../../config/ApiUrl";
// import { BaseUrl, Token } from "../../config/Url";

// const BannerSlider = () => {
//   const [brands, setBrands] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [current, setCurrent] = useState(0);

//   const scrollRef = useRef(null);
//   const animationRef = useRef(null);
//   const isHovered = useRef(false);

//   // Fetch slider data
//   useEffect(() => {
//     const fetchBrands = async () => {
//       try {
//         const response = await axios.get(`${BaseUrl}${API_URLS.Slider}`, {
//           headers: {
//             Authorization: Token,
//             "Content-Type": "application/json",
//           },
//         });
//         setBrands(response.data?.data || response.data || []);
//       } catch (err) {
//         console.log("Error fetching brands:", err);
//         setError(err.response?.data?.message || "Failed to fetch brands");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchBrands();
//   }, []);

//   // Auto-scroll function
//   const autoScroll = () => {
//     if (!isHovered.current && brands.length) {
//       setCurrent((prev) => (prev + 1) % brands.length);
//     }
//     animationRef.current = requestAnimationFrame(autoScroll);
//   };

//   // Start auto-scroll
//   useEffect(() => {
//     animationRef.current = requestAnimationFrame(autoScroll);
//     return () => cancelAnimationFrame(animationRef.current);
//   }, [brands]);

//   if (loading)
//     return <p className="text-center mt-10 text-gray-600">Loading...</p>;
//   if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
//   if (!brands.length) return null;

//   return (
//     <div
//       className="relative w-full overflow-hidden rounded-none shadow-lg m-0 p-0"
//       onMouseEnter={() => (isHovered.current = true)}
//       onMouseLeave={() => (isHovered.current = false)}
//     >
//       {/* Slider Container */}
//       <div
//         className="flex transition-transform duration-700 ease-in-out"
//         style={{ transform: `translateX(-${current * 100}%)` }}
//       >
//         {brands.map((item) => (
//           <div key={item.id} className="w-full flex-shrink-0 relative">
//             <img
//               src={item.image}
//               alt={item.main_title || item.brand_name}
//               className="w-full h-[60vh] object-cover"
//             />
//           </div>
//         ))}
//       </div>

//       {/* Manual Scroll Buttons */}
//       <button
//         onClick={() =>
//           setCurrent((prev) => (prev === 0 ? brands.length - 1 : prev - 1))
//         }
//         className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
//       >
//         ❮
//       </button>
//       <button
//         onClick={() => setCurrent((prev) => (prev + 1) % brands.length)}
//         className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
//       >
//         ❯
//       </button>

//       {/* Dots Indicator */}
//       <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
//         {brands.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrent(index)}
//             className={`w-3 h-3 rounded-full ${
//               current === index ? "bg-orange-500" : "bg-red-600"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BannerSlider;


import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_URLS } from "../../config/ApiUrl";
import { BaseUrl, Token } from "../../config/Url";

const BannerSlider = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [current, setCurrent] = useState(0);

  // Fetch slider data
  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await axios.get(`${BaseUrl}${API_URLS.Slider}`, {
          headers: {
            Authorization: Token,
            "Content-Type": "application/json",
          },
        });
        setBrands(response.data?.data || response.data || []);
      } catch (err) {
        console.log("Error fetching brands:", err);
        setError(err.response?.data?.message || "Failed to fetch brands");
      } finally {
        setLoading(false);
      }
    };
    fetchBrands();
  }, []);

  // Auto-scroll every 3 seconds
  useEffect(() => {
    if (!brands.length) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % brands.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [brands.length]);

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!brands.length) return null;

  return (
    <div className="relative w-full overflow-hidden rounded-none shadow-lg m-0 p-0">
      {/* Slider Container */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {brands.map((item) => (
          <div key={item.id} className="w-full flex-shrink-0 relative">
            <img
              src={item.image}
              alt={item.main_title || item.brand_name}
              className="w-full h-[60vh] object-cover"
            />
          </div>
        ))}
      </div>

      {/* Manual Scroll Buttons */}
      <button
        onClick={() =>
          setCurrent((prev) => (prev === 0 ? brands.length - 1 : prev - 1))
        }
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
      >
        ❮
      </button>
      <button
        onClick={() => setCurrent((prev) => (prev + 1) % brands.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
      >
        ❯
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {brands.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              current === index ? "bg-orange-500" : "bg-red-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerSlider;
