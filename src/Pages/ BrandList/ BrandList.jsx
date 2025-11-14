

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
  const animationRef = useRef(null);
  const isHovered = useRef(false);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await axios.get(`${BaseUrl}${API_URLS.brand}`, {
          headers: {
            Authorization: Token,
            "Content-Type": "application/json",
          },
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
        left: direction === "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };

  // Auto scroll using requestAnimationFrame
  const autoScroll = () => {
    if (scrollRef.current && !isHovered.current) {
      scrollRef.current.scrollLeft += 1;
      if (
        scrollRef.current.scrollLeft + scrollRef.current.clientWidth >=
        scrollRef.current.scrollWidth
      ) {
        scrollRef.current.scrollLeft = 0;
      }
    }
    animationRef.current = requestAnimationFrame(autoScroll);
  };

  useEffect(() => {
    animationRef.current = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(animationRef.current);
  }, [brands]);

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="relative w-full py-6 pb-4 h-FULL bg-red-100">
      {/* Left Scroll Button (hidden on mobile) */}
      <button
        onClick={() => scroll("left")}
        className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 md:w-10 md:h-10 rounded-full shadow-lg items-center justify-center hover:scale-110 transition-transform z-10"
        style={{
          background: "linear-gradient(135deg, #f59e0b, #ef4444)",
          color: "white",
        }}
      >
        <ChevronLeft size={20} className="md:size-[28px]" />
      </button>

      {/* Brands Container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-hidden space-x-4 scrollbar-hide px-4 sm:px-8 md:px-16"
        onMouseEnter={() => (isHovered.current = true)}
        onMouseLeave={() => (isHovered.current = false)}
      >
        {brands.map((brand, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center flex-shrink-0 w-16 h-16 sm:w-20 
            sm:h-20 md:w-24 md:h-24 rounded-full bg-white shadow hover:scale-105 transition-transform
             cursor-pointer"
          >
            <img
              src={brand.image}
              alt={brand.brand_name}
              className="w-12 h-12 sm:w-16 sm:h-16 md:w-16 md:h-16 object-contain"
            />
          </div>
        ))}
      </div>

      {/* Right Scroll Button (hidden on mobile) */}
      <button
        onClick={() => scroll("right")}
        className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 md:w-10 md:h-10 rounded-full shadow-lg items-center justify-center hover:scale-110 transition-transform z-10"
        style={{
          background: "linear-gradient(135deg, #f59e0b, #ef4444)",
          color: "white",
        }}
      >
        <ChevronRight size={20} className="md:size-[28px]" />
      </button>
    </div>
  );
};

export default BrandList;
