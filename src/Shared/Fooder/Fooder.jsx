import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faYoutube,
  faLinkedin,
  faInstagram,
  faFacebook,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faChevronUp } from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  return (
    <footer className="relative bg-white px-5 pt-10 pb-5 text-black text-sm">
      {/* Socials */}
      <div className="flex justify-center gap-3 mb-8 flex-wrap">
        {/* YouTube */}
        <a
          href="#"
          className="flex items-center gap-3 border-2 border-red-600 px-4 py-2 rounded-full font-semibold text-black hover:bg-red-50 transition-all duration-300"
        >
          <FontAwesomeIcon icon={faYoutube} className="text-red-600 text-2xl" />
          CrazzyHub
        </a>

        {/* LinkedIn */}
        <a
          href="#"
          className="flex items-center gap-3 border-2 border-blue-700 px-4 py-2 rounded-full font-semibold text-black hover:bg-blue-50 transition-all duration-300"
        >
          <FontAwesomeIcon
            icon={faLinkedin}
            className="text-blue-700 text-2xl"
          />
          CrazzyHub
        </a>

        {/* Instagram */}
        <a
          href="#"
          className="flex items-center gap-3 border-2 border-pink-500 px-4 py-2 rounded-full font-semibold text-black hover:bg-pink-50 transition-all duration-300"
        >
          <FontAwesomeIcon
            icon={faInstagram}
            className="text-pink-500 text-2xl"
          />
          CrazzyHub
        </a>

        {/* Facebook */}
        <a
          href="#"
          className="flex items-center gap-3 border-2 border-blue-600 px-4 py-2 rounded-full font-semibold text-black hover:bg-blue-50 transition-all duration-300"
        >
          <FontAwesomeIcon
            icon={faFacebook}
            className="text-blue-600 text-2xl"
          />
          CrazzyHub
        </a>

        {/* Twitter */}
        <a
          href="#"
          className="flex items-center gap-3 border-2 border-blue-400 px-4 py-2 rounded-full font-semibold text-black hover:bg-blue-50 transition-all duration-300"
        >
          <FontAwesomeIcon
            icon={faTwitter}
            className="text-blue-400 text-2xl"
          />
          CrazzyHub
        </a>
      </div>

      {/* Columns */}
      <div className="flex flex-col sm:flex-row flex-wrap justify-between gap-5 mb-5">
        <div className="flex-1 min-w-[150px]">
          <h4 className="mb-2 text-sm font-semibold">Support</h4>
          <a href="#" className="block mb-1 hover:underline">
            Contact Us
          </a>
        </div>
        <div className="flex-1 min-w-[150px]">
          <h4 className="mb-2 text-sm font-semibold">Policies</h4>
          <a href="#" className="block mb-1 hover:underline">
            Terms & Conditions
          </a>
          <a href="#" className="block mb-1 hover:underline">
            Privacy Policy
          </a>
          <a href="#" className="block mb-1 hover:underline">
            Return, Replacement & Refund.
          </a>
        </div>
        <div className="flex-1 min-w-[150px]">
          <h4 className="mb-2 text-sm font-semibold">Know More</h4>
          <a href="#" className="block mb-1 hover:underline">
            About Us
          </a>
          <a href="#" className="block mb-1 hover:underline">
            Our Stores
          </a>
          <a href="#" className="block mb-1 hover:underline">
            Service Center
          </a>
        </div>
        <div className="flex-1 min-w-[250px]">
          <h4 className="mb-2 text-sm font-semibold">
            Contact Information Head Office
          </h4>
          <p>CRAZZYHUB RETAIL PVT. LTD,</p>
          <p>SS-1281 Sector-H Ashiyana, LDA Colony,</p>
          <p>Lucknow, 226012 Uttar Pradesh, India.</p>
          <p>CIN - U52590UP2021PTC153464</p>
        </div>
      </div>

      {/* WhatsApp Icon */}
      <a
        href="#"
        className="absolute right-5 top-28 text-3xl text-green-500 cursor-pointer hover:scale-110 transition-transform"
      >
        <i className="fa-brands fa-whatsapp"></i>
      </a>

      {/* Scroll Top */}
      <button
        className="absolute right-5 bottom-5 text-xl text-gray-500 cursor-pointer hover:text-black transition-colors"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <FontAwesomeIcon icon={faChevronUp} />
      </button>
      {/* Copyright */}
      <div className="mt-5 pt-3 border-t border-gray-300 text-center text-xs">
        ©2025 CRAZZYHUB RETAIL PVT. LTD. All Rights Reserved | Designed by{" "}
        <a href="#" className="text-blue-600 hover:underline">
          Aara Technologies Pvt. Ltd.
        </a>
      </div>
    </footer>
  );
};

export default Footer;
