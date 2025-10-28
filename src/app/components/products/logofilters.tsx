"use client"

import { FilterContext } from "@/app/context/FilterContext";
import Image from "next/image";
import { useContext } from "react";


export default function LogoFilter() {
  const { applyFilter  } = useContext(FilterContext);

  return (
    <>
     
      <div className="container mx-auto grid grid-cols-4 my-5 gap-6 p-2">
         
     
        {/* Card 1 */}
        <div
          onClick={() => applyFilter({ brand: "Nike" })}
          className="relative cursor-pointer bg-[#F5F5F5] rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 flex p-2 items-center"
        >
          <button className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition text-sm font-bold">
            ✕
          </button>
          <Image
            src="/images/nike-logo.png"
            alt="Nike logo"
            width={30}
            height={30}
            className="rounded-md"
          />
          <p className="font-medium text-xs md:text-md ms-2 text-[#1D1E20] md:text-lg">
            Nike
          </p>
        </div>

        {/* Card 2 */}
        <div
          onClick={() => applyFilter({ brand: "Adidas" })}
          className="relative cursor-pointer bg-[#F5F5F5] rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 flex p-2 items-center"
        >
          <button className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition text-sm font-bold">
            ✕
          </button>
          <Image
            src="/images/adidas_copy.jpeg"
            alt="Adidas logo"
            width={30}
            height={30}
            className="rounded-md"
          />
          <p className="font-medium text-xs md:text-md ms-2 text-[#1D1E20] md:text-lg">
            Adidas
          </p>
        </div>

        {/* Card 3 */}
        <div
          onClick={() => applyFilter({ brand: "Puma" })}
          className="relative cursor-pointer bg-[#F5F5F5] rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 flex p-2 items-center"
        >
          <button className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition text-sm font-bold">
            ✕
          </button>
          <Image
            src="/images/puma_copy.jpeg"
            alt="Puma logo"
            width={30}
            height={30}
            className="rounded-md"
          />
          <p className="font-medium text-xs md:text-md ms-2 text-[#1D1E20] md:text-lg">
            Puma
          </p>
        </div>

        {/* Card 4 */}
        <div
          onClick={() => applyFilter({ brand: "Reebok" })}
          className="relative cursor-pointer bg-[#F5F5F5] rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 flex p-2 items-center"
        >
          <button className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition text-sm font-bold">
            ✕
          </button>
          <Image
            src="/images/reebok.jpg"
            alt="Reebok"
            width={30}
            height={30}
            className="rounded-md"
          />
          <p className="font-medium text-xs md:text-lg ms-2 text-[#1D1E20]">
            Reebok
          </p>
        </div>


      </div>
    </>
  );
}
