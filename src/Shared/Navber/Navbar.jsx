// import { Search, MapPin, Heart, ShoppingCart, User } from "lucide-react";

// export default function Navbar() {
//     return (
//       <>
//     <div className="w-full ">
//       {/* 🔹 Top black section */}
//       <div className="bg-black h-2 w-full"></div>

//       {/* 🔹 Middle gradient section */}
//       <div className="bg-orange-500 text-white py-3 px-6 flex flex-wrap justify-between items-center">
//         {/* Left: Location */}
//         <div className="flex items-center flex-col space-x-2 text-sm font-semibold">
//           <span>Delivery to</span>
//           <div className="flex items-center font-bold">
//             <span>Location</span>
//             <MapPin className="w-4 h-4 ml-1" />
//           </div>
//         </div>

//         {/* Center: Search bar */}
//         <div className="flex flex-1 justify-center px-4">
//           <div className="flex items-center bg-white rounded-full w-full max-w-lg px-3">
//             <input
//               type="text"
//               placeholder="Search for Products, Brands, Offers"
//               className="flex-1 py-2 px-2 text-gray-700 focus:outline-none rounded-full"
//             />
//             <Search className="w-5 h-5 text-gray-600" />
//           </div>
//         </div>

//         {/* Center: Logo */}
//         <div className="flex-shrink-0 mx-4">
//           <img
//             src="https://www.crazzyhub.com/static/media/weblogo.77a9ceab0e5b281d7a91.png"
//             alt="logo"
//             className="h-17 w-17 object-contain"
//           />
//         </div>

//         {/* Right: Wishlist / Cart / Account */}
//         <div className="flex items-center space-x-6 text-sm font-semibold">
//           <div className="flex items-center  space-x-1">
//             <span>Wishlist</span>
//             <span className="font-bold">0 Items</span>
//             <Heart className="w-4 h-4 ml-1" />
//           </div>
//           <div className="flex items-center space-x-1">
//             <span>0 Items</span>
//             <ShoppingCart className="w-4 h-4" />
//           </div>
//           <div className="flex items-center  space-x-1">
//             <span>My Account</span>
//             <span className="font-bold flex flex-col">Sign In</span>
//             <User className="w-4 h-4" />
//           </div>
//         </div>
//       </div>

//       {/* 🔹 Bottom white section */}
//       <div className="bg-white text-black font-semibold flex justify-center space-x-8 py-2 text-sm shadow-md">
//         <a href="#">Books & More</a>
//         <a href="#">Mobiles & Tablets</a>
//         <a href="#">TVs & Electronics</a>
//         <a href="#">Laptop & Accessories</a>
//         <a href="#">Computer & Peripherals</a>
//         <a href="#">Smart Technology</a>
//         <a href="#">Mobile Accessories</a>
//       </div>
//             </div>
//             </>
//   );
// }



import { Search, MapPin, Heart, ShoppingCart, User } from "lucide-react";

export default function Navbar() {
  return (
    <>
      <div className="w-full relative">
        {/* 🔹 Top black section */}
        <div className="bg-black h-2 w-full"></div>

        {/* 🔹 Middle gradient section */}
        <div className="bg-orange-500 text-white py-3 px-6 flex flex-wrap justify-between items-center relative">
          {/* Left: Location */}
          <div className="flex items-center flex-col text-sm font-semibold">
            <span>Delivery to</span>
            <div className="flex items-center font-bold">
              <span>Location</span>
              <MapPin className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Center: Search bar */}
          <div className="flex flex-1 justify-center px-4">
            <div className="flex items-center bg-white rounded-full w-full max-w-lg px-3">
              <input
                type="text"
                placeholder="Search for Products, Brands, Offers"
                className="flex-1 py-2 px-2 text-gray-700 focus:outline-none rounded-full"
              />
              <Search className="w-5 h-5 text-gray-600" />
            </div>
          </div>

          {/* ✅ Centered Logo (perfect alignment) */}
          <div className="absolute left-[63%] top-[63%]  -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <img
              src="https://www.crazzyhub.com/static/media/weblogo.77a9ceab0e5b281d7a91.png"
              alt="logo"
              className="h-20 w-auto object-contain"
            />
          </div>

          {/* Right: Wishlist / Cart / Account */}
          <div className="flex items-center space-x-6 text-sm font-semibold">
            <div className="flex items-center space-x-1">
              <span>Wishlist</span>
              <span className="font-bold">0 Items</span>
              <Heart className="w-4 h-4 ml-1" />
            </div>
            <div className="flex items-center space-x-1">
              <span>0 Items</span>
              <ShoppingCart className="w-4 h-4" />
            </div>
            <div className="flex items-center space-x-1">
              <span>My Account</span>
              <span className="font-bold flex flex-col">Sign In</span>
              <User className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* 🔹 Bottom white section */}
        <div className="bg-white text-black font-semibold flex justify-center space-x-8 py-2 text-sm shadow-md">
          <a href="#">Books & More</a>
          <a href="#">Mobiles & Tablets</a>
          <a href="#">TVs & Electronics</a>
          <a href="#">Laptop & Accessories</a>
          <a href="#">Computer & Peripherals</a>
          <a href="#">Smart Technology</a>
          <a href="#">Mobile Accessories</a>
        </div>
      </div>
    </>
  );
}
