import React from "react";

const Banner3 = () => {
  return (
    <img
      src="https://crazzyhub.s3.amazonaws.com/media/banner/laptop_all.webp"
      alt="banner"
      className="
        w-full
        h-[35vh]        /* Mobile */
        sm:h-[45vh]     /* Small Tablets */
        md:h-[55vh]     /* Tablets */
        lg:h-[65vh]     /* Laptops */
        xl:h-[65vh]     /* Large Screens */
        object-cover
      "
    />
  );
};

export default Banner3;


           