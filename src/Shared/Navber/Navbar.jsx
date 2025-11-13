import { Search,  } from "lucide-react";
import { FaUserAlt, FaShoppingCart, FaHeart, FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


export default function Navbar() {
    const navigate = useNavigate();

  return (
    <div className="w-full relative  ">
      {/* 🔹 SECTION 1 — Navbar */}
      <section>
        {/* Top black strip */}
        <div className="bg-black  w-full "></div>

        {/* Middle orange area */}
        <div className="bg-orange-500 text-white py-3 px-16 flex items-center justify-between relative gap-6">
          {/* Left: Location */}
          <div className="flex flex-col items-center text-sm font-semibold leading-tight">
            <span>Delivery to</span>
            <div className="flex items-center font-bold mt-1">
              <span>Location</span>
              <FaMapMarkerAlt className="w-5 h-5 ml-1 px-0.5" />
            </div>
          </div>

          {/* Center: Search bar + Rotating Logo */}
          <div className="flex flex-1 justify-center items-center gap-6 relative">
            {/* Search bar */}
            <div className="flex items-center bg-white rounded-full w-full max-w-lg px-3 shadow-md">
              <input
                type="text"
                placeholder="Search for Products, Brands, Offers"
                className="flex-1 py-2 px-2 text-gray-700 focus:outline-none rounded-full text-sm"
              />
              <Search className="w-5 h-5 text-gray-600" />
            </div>
            {/* Rotating Logo (nicely aligned right of search) */}

            <div
                className="animate-tilt absolute left-[88%] top-[63%]  -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
            >
              <img
                src="https://www.crazzyhub.com/static/media/weblogo.77a9ceab0e5b281d7a91.png"
                alt="logo"
                className="h-20 w-auto object-contain"
              />
            </div>
          </div>

          {/* Right: Wishlist / Cart / Account */}
          <div className="flex items-center justify-end gap-10 text-sm font-semibold">
            {/* Wishlist */}
            <div className="flex flex-col gap-0 items-center">
              <span className="text-xs">Wishlist</span>
              <div className="flex items-center mt-0">
                <span className="font-bold text-lg">0 Items</span>
                <FaHeart className="w-6 h-6 ml-1 px-0.5" />
              </div>
            </div>

            {/* Cart */}
            <div className="flex flex-col gap-0 items-center">
              <span className="text-xs">Cart</span>
              <div className="flex items-center mt-0">
                <span className="font-bold text-lg">0 Items</span>
                <FaShoppingCart className="w-6 h-6 ml-1 px-0.5" />
              </div>
            </div>

            {/* Account */}
            <div
              onClick={() => navigate("/login")}
              className="flex flex-col gap-0 items-center"
            >
              <span className="text-xs">My Account</span>
              <div className="flex items-center mt-0">
                <span className="font-bold text-lg">Sign In</span>
                <FaUserAlt className="w-5 h-5 ml-1 px-0.5 " />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom white section */}
        <section
          className="bg-white  text-black font-semibold 
        flex justify-center gap-10 py-2 text-sm shadow-md shadow-amber-400 shadow-b-lg relative z-10"
        >
          <a href="#">Books & More</a>
          <a href="#">Mobiles & Tablets</a>
          <a href="#">TVs & Electronics</a>
          <a href="#">Laptop & Accessories</a>
          <a href="#">Computer & Peripherals</a>
          <a href="#">Smart Technology</a>
          <a href="#">Mobile Accessories</a>
        </section>
      </section>
    </div>
  );
}
