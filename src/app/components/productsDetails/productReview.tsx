"use client"

import toast, { Toaster } from "react-hot-toast";

export default function ProductReview({ reviews }: any) {


function addToCart(){
  toast.success("Added to cart")
}

    return (
      <div className="p-6 container mx-auto mb-45">
        <p className="font-extrabold text-2xl text-[#1D1E20] mb-4">Reviews</p>
  
        {reviews.reviews.map((review: any, index: number) => (
          <div
            key={review.id || index}
            className="mb-6 p-4 bg-white rounded-lg shadow-md"
          >
            <div className="flex items-center gap-4 justify-center">
              <div className="w-12 h-12 rounded-full bg-[#E9E9E9] shrink-0"></div>
              <h1 className="text-[#1D1E20] font-bold text-lg">{review.reviewer}</h1>
              <span className="ml-auto text-yellow-500 font-semibold">
                ★ {review.rating}
              </span>
            </div>
  
            <p className="text-[#8F959E] mt-2 ms-16">
              {review.comment.split(' ').slice(0, 15).join(' ')}...
            </p>
          </div>
        ))}

        <h2 className="text-[#1D1E20] font-extrabold ">Total Price <span> $450</span></h2>
        <p className="text-[#8F959E]">Vat included</p>
        <button onClick={addToCart} className="bg-[#0C4B54] fixed p-5 w-[50%] lg:w-[35%] bottom-20 left-1/2  translate-x-[-50%] rounded-xl  flex items-center justify-center text-white round cursor-pointer hover:scale-110 transition-all duration-200">Add To Cart +</button>

        <Toaster />
      </div>
    );
  }
  