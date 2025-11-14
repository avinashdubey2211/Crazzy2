import React, { useEffect, useState, useRef } from "react";
// import axios from "axios";
import { API_URLS } from "../../config/ApiUrl";
import { BaseUrl, Token } from "../../config/Url";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductListFn } from "../../Service/Product/ProductList";

const BookAndMore = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);
  const animationRef = useRef(null);
  const isHovered = useRef(false);

  useEffect(() => {
    const fetchBooks = async () => {
      const res = await ProductListFn();

      console.log(res, "this my product responses");
    };

    fetchBooks();
  }, []);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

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
  }, [books]);

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading...2</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!books.length)
    return <p className="text-center mt-10 text-gray-500">No books found</p>;

  return (
    <div className="relative w-full">
      <ChevronLeft
        size={30}
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 cursor-pointer z-10 text-gray-700 hover:text-gray-900"
      />
      <div
        ref={scrollRef}
        onMouseEnter={() => (isHovered.current = true)}
        onMouseLeave={() => (isHovered.current = false)}
        className="flex gap-6 overflow-x-auto py-6 px-4 scrollbar-hide"
      >
        {books.map((book) => (
          <div
            key={book.id}
            className="flex-shrink-0 w-64 md:w-60 lg:w-64 bg-white border border-gray-300 rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-shadow"
          >
            <img
              src={
                book.image ||
                "https://via.placeholder.com/200x250?text=No+Image"
              }
              alt={book.Meta_Title}
              className="w-full h-48 object-cover rounded-md mb-3"
            />
            <h4 className="text-md font-semibold mb-1 line-clamp-2">
              {book.Meta_Title}
            </h4>
            <p className="text-gray-600">{book.Meta_Description}</p>
          </div>
        ))}
      </div>
      <ChevronRight
        size={30}
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer z-10 text-gray-700 hover:text-gray-900"
      />
    </div>
  );
};

export default BookAndMore;
