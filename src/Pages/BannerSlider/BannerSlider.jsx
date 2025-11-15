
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
