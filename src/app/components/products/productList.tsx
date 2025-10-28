"use client"

import { FilterContext } from "@/app/context/FilterContext";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { FaRegHeart } from "react-icons/fa";
import { FaSliders } from "react-icons/fa6";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export default function ProductList() {
  const { products , loading } = useContext(FilterContext);


  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-10 gap-6 p-4">
        {loading
          ? (
    
            Array.from({ length: 15 }).map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-4 animate-pulse">
                <div className="w-full h-48 bg-gray-200 mb-4 rounded-md"></div>
                <div className="h-5 bg-gray-200 w-3/4 mb-2 rounded"></div>
                <div className="h-4 bg-gray-200 w-1/2 mb-2 rounded"></div>
                <div className="h-4 bg-gray-200 w-1/4 rounded"></div>
              </div>
            ))
          ) : (

            products.map((product: any) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <div className="bg-white rounded-lg shadow-md p-4 relative hover:shadow-lg transition">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={200}
                    height={200}
                    className="w-full h-48 object-cover mb-4 rounded-md"
                  />
                  <FaRegHeart className="absolute top-8 right-8 text-2xl hover:text-red-500 transition" />
                  <h2 className="text-lg font-semibold">
                    {product.name.split(" ").slice(0, 2).join(" ")}
                  </h2>
                  <p className="text-gray-600">
                    <span className="font-bold text-red-900">{product.brands[0]}</span> sportwear club fleece
                  </p>
                  <p className="text-orange-600">${product.price}</p>

                  <div className="flex justify-between items-center mt-2">
  <p className="space-x-2 text-sm text-gray-700">
    Sizes Available:{" "}
    {product.sizes.map((item: any, index: number) => (
      <span
        key={index}
        className="text-gray-600 border border-gray-300 rounded-md px-2 py-0.5 text-xs"
      >
        {item}
      </span>
    ))}
  </p>

  <div className="flex items-center">
    {Array.from({ length: 5 }, (_, i) => {
      const rating = product.average_rating || 0;
      if (rating >= i + 1)
        return <FaStar key={i} className="text-yellow-400" />;
      else if (rating >= i + 0.5)
        return <FaStarHalfAlt key={i} className="text-yellow-400" />;
      else return <FaRegStar key={i} className="text-yellow-400" />;
    })}
  </div>
</div>
                </div>
              </Link>
            ))
          )}
      </div>

      <Link href={"/filters"}>
        <FaSliders className="fixed bottom-6 right-6 text-4xl text-white bg-black rounded-full p-2" />
      </Link>
    </>
  );
}
