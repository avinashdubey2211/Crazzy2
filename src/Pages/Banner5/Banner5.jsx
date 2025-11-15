import React from "react";

const banner_deatils = [
  {
    id: 21,
    banner_section: "deal_banner",
    image:
    "https://crazzyhub.s3.amazonaws.com/media/banner/mobiles-And-Accessories-Dektop-Viw.webp",

    offer_tag: "trending",
    main_title: "Trending Deals",
    description: "Get the best deals on mobiles and accessories",
    button_name: "Shop Now",
    manual_link: "#",
    is_active_manual_link: true,
    is_active_for_user: true,
    store: 1,
    category: 24,
  },
 
 
];

const Banner5 = () => {
  if (!banner_deatils || banner_deatils.length === 0) return null;

  const banner = banner_deatils[0]; 

  return (
    <div className="w-full h-[55vh] relative rounded-lg overflow-hidden">
      {/* Banner Image */}
      <img
        src={banner.image}
        alt={banner.main_title || "banner"}
        className="w-full h-full object-cover"
      />

      {/* Overlay dark layer */}
      <div className="absolute inset-0 bg-black/30"></div>

    </div>
  );
};

export default Banner5;
