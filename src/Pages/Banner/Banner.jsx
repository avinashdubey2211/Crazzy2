import React from "react";

const Banner = () => {
  return (
    <img
      src="https://crazzyhub.s3.amazonaws.com/media/banner/Smart-tv-available-at-poorvika-web-banner-1900-600.webp"
      alt="banner"
      className="
        w-full
        h-[35vh]        /* Mobile */
        sm:h-[45vh]     /* Small Tablets */
        md:h-[55vh]     /* Tablets */
        lg:h-[70vh]     /* Laptops */
        xl:h-[70vh]     /* Large Screens */
        object-cover
      "
    />
  );
};

export default Banner;









