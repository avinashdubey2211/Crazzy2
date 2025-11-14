

import React, { useEffect, useState } from "react";

const BannerImg = () => {
  const [current, setCurrent] = useState(0);

  const data = [
    {
      id: 14,
      slider_section: "1",
      text_shape_icon: null,
      text_icon: null,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/banner/iPhone-Air-Pre-Order-Now-available-from-19-september-W5.webp",
      main_title: "Samsung Galaxy A17 5G",
      description: "Buy Now",
      button_name: "Buy Now",
      link: "https://www.crazzyhub.com/products/3970/7897/samsung-galaxy-a17-5g",
      is_active_for_user: true,
      store: 1,
      category: 28,
    },
    {
      id: 31,
      slider_section: "1",
      text_shape_icon: null,
      text_icon: null,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/slider/Apple-Iphone-new-launch-wb.webp",
      main_title: "Apple iPhone 17 Series Available Now",
      description: "Apple iPhone 17 Series Available Now",
      button_name: "Shop Now",
      link: "https://www.crazzyhub.com/products/4050/8288/apple-iphone-17",
      is_active_for_user: true,
      store: 1,
      category: 28,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % data.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [data.length]);

  return (
    <div className="relative w-full   overflow-hidden rounded-none shadow-lg m-0 p-0">
      {/* Slider Container */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {data.map((item) => (
          <div key={item.id} className="w-full flex-shrink-0 relative">
            <img
              src={item.image}
              alt={item.main_title}
              className="w-full h-[60vh] object-cover"
            />
          </div>
        ))}
      </div>

      {/* Manual Scroll Buttons */}
      {/* <button
        onClick={() =>
          setCurrent((prev) => (prev === 0 ? data.length - 1 : prev - 1))
        }
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
      >
        ❮
      </button>
      <button
        onClick={() => setCurrent((prev) => (prev + 1) % data.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
      >
        ❯
      </button> */}

      {/* Dots Indicator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {data.map((_, index) => (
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

export default BannerImg;