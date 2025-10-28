"use client"

import { FaArrowLeftLong } from "react-icons/fa6";
import { HiOutlineShoppingBag } from "react-icons/hi2"

import LogoFilters from "./logofilters";
import { useContext } from "react";
import { FilterContext } from "@/app/context/FilterContext";



export default function Navbar() {
    
  let { language, setLanguage } = useContext(FilterContext);

    return <>
    
       <div className="flex justify-between items-center p-5 border-b border-b-[#8899a7]  ">



       <FaArrowLeftLong className="cursor-pointer hover:text-red-500 transform hover:scale-125 duration-200" />
       <h1 className="text-[#8899a7] font-bold">Men's Wear</h1>
       
        <div className="flex gap-3 items-center">
       <HiOutlineShoppingBag className="text-xl cursor-pointer hover:text-red-500 transform hover:scale-125 duration-200"  />
     
        <button
          className={`px-4 py-2 rounded ${language === "en" ? "bg-[#0C4B54] text-white" : "bg-gray-200"}`}
          onClick={() => setLanguage("en")}
        >
          en
        </button>
        <button
          className={`px-4 py-2 rounded ${language === "fr" ? "bg-[#0C4B54] text-white" : "bg-gray-200"}`}
          onClick={() => setLanguage("fr")}
        >
          fr
        </button>
      </div>
          
       </div>  
  

    

    <LogoFilters  />


    </>
}