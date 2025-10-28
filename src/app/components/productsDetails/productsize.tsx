"use client"

import { useState } from 'react'


export default function ProductSizes({ data }: any) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const sizes = ['S', 'M', 'L', 'XL', '2XL']



    console.log(data.available_sizes);
    
  return (
    <div className="container mx-auto grid grid-cols-5  gap-3 sm:gap-5  p-3 sm:p-4 lg:p-6 justify-items-center">
      {sizes.map((size) => (
        <div
          key={size}
          onClick={() => setSelectedSize(size)}
          className={`flex items-center justify-center cursor-pointer rounded-xl w-[90px] h-[65px] sm:w-[100px] sm:h-[70px] font-bold text-lg sm:text-xl transition-all duration-200 ${
            selectedSize === size
              ? 'bg-[#0C4B54] text-white scale-105'
              : 'bg-[#E9E9E9] text-black hover:bg-[#d8d8d8]'
          }`}
        >
          {size}
        </div>
      ))}
    
    </div>
  )
}
