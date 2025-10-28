"use client";

import { Fragment, useContext, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { IoIosArrowForward } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { FaStar } from "react-icons/fa";
import Link from "next/link";
import { FilterContext } from "@/app/context/FilterContext";

export default function Page() {


  // States
  const [isOpen, setIsOpen] = useState(false);
  const { applyFilter } = useContext(FilterContext);
  const [selectedFilters, setSelectedFilters] = useState<any>({});
  const [loading, setLoading] = useState(false);



  // functions

  const handleFilterChange = (newFilter: any) => {
    setSelectedFilters((prev: any) => ({ ...prev, ...newFilter }));
  };

  const handleApply = async () => {
    setLoading(true);
    await applyFilter(selectedFilters);
    setLoading(false);
  };

  const clearFilters = () => {
    setSelectedFilters({});
    applyFilter({});
  };





  /// UI

  return (
    <div className="mx-auto container p-7 my-10">
      {/* Header */}
      <div className="flex justify-between mb-10">
        <h1 className="text-[#8F959E]">Sort and Filter</h1>

        {/* Sort Modal */}
        <Transition appear show={isOpen} as={Fragment}>
          <Dialog as="div" className="relative z-10" onClose={() => setIsOpen(false)}>
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed inset-0 bg-black/50" />
            </Transition.Child>

            <div className="fixed inset-0 flex justify-center items-end">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-200"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-150"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="bg-white relative rounded-2xl p-6 w-full max-w-md shadow-lg">
                  <Dialog.Title className="text-lg text-center font-bold">Sort By</Dialog.Title>

                  <p
                    onClick={() => handleFilterChange({ sort_by: "price", sort_order: "asc" })}
                    className="mt-2 text-[#0D4B54] p-4 border-b border-b-[#E9E9E9] cursor-pointer"
                  >
                    Price Lowest First
                  </p>
                  <p
                    onClick={() => handleFilterChange({ sort_by: "price", sort_order: "desc" })}
                    className="mt-2 text-[#0D4B54] p-4 border-b border-b-[#E9E9E9] cursor-pointer"
                  >
                    Price Highest First
                  </p>
                  <p
                    onClick={() => handleFilterChange({ sort_by: "rating", sort_order: "desc" })}
                    className="mt-2 text-[#0D4B54] p-4 border-b border-b-[#E9E9E9] cursor-pointer"
                  >
                    Best Rating
                  </p>

                  <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-[3px] bg-[#B9BEC2] rounded-full"
                  ></button>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </Dialog>
        </Transition>

        <Link href={"/"}>
          <IoClose className="text-[#8F959E] cursor-pointer hover:text-red-600 text-2xl" />
        </Link>
      </div>

      {/* Sort Section */}
      <div className="flex justify-between border rounded-2xl border-[#E9E9E9] p-4">
        <h1 className="text-black text-2xl">Sort By</h1>
        <button
          onClick={() => setIsOpen(true)}
          className="text-[#8F959E] flex items-center cursor-pointer"
        >
          Most Recommended <IoIosArrowForward className="ms-3" />
        </button>
      </div>

      {/* Price Section */}
      <div className="border border-[#E9E9E9] my-10 rounded-2xl p-4">
        <h2 className="text-black font-bold text-2xl mb-4">Price</h2>
        <div className="grid grid-cols-2 gap-4 ">
          {[
            { label: "Less than 50 EGP", min_price: 0, max_price: 50 },
            { label: "50 - 100 EGP", min_price: 50, max_price: 100 },
            { label: "100 - 200 EGP", min_price: 100, max_price: 200 },
            { label: "200 - 500 EGP", min_price: 200, max_price: 500 },
            { label: "More than 500 EGP", min_price: 500 },
          ].map((item, i) => (
            <button
              key={i}
              onClick={() => handleFilterChange(item)}
              className={`p-2 rounded-2xl transition-all cursor-pointer ${
                selectedFilters.min_price === item.min_price &&
                selectedFilters.max_price === item.max_price
                  ? "bg-[#0C4B54] text-white font-semibold"
                  : "bg-[#E9E9E9] text-[#8899A7]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Size Section */}
      <div className="border border-[#E9E9E9] my-10 rounded-2xl p-4">
        <h2 className="text-black font-bold text-2xl mb-4">Size</h2>
        <div className="grid grid-cols-5 gap-2">
          {["XS", "S", "M", "L", "XL"].map((s) => (
            <button
              key={s}
              onClick={() => handleFilterChange({ size: s })}
              className={`p-2 rounded-2xl transition-all cursor-pointer ${
                selectedFilters.size === s
                  ? "bg-[#0C4B54] text-white font-semibold"
                  : "bg-[#E9E9E9] text-[#8899A7]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Rating Section */}
      <div className="border border-[#E9E9E9] my-10 rounded-2xl p-4">
        <h2 className="text-black font-bold text-2xl mb-4">Rating</h2>
        <div className="grid grid-cols-3 gap-2">
          {[4, 3, 2].map((r) => (
            <button
              key={r}
              onClick={() => handleFilterChange({ min_rating: r })}
              className={`flex cursor-pointer items-center justify-center gap-1 p-2 rounded-2xl transition-all ${
                selectedFilters.min_rating === r
                  ? "bg-[#0C4B54] text-white font-semibold"
                  : "bg-[#E9E9E9] text-[#8899A7]"
              }`}
            >
              {r}+ <FaStar className="text-yellow-400" />
            </button>
          ))}
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="flex justify-between mt-20 items-center">
        <button
          onClick={clearFilters}
          className="text-black text-lg font-semibold underline hover:text-[#0C4B54] transition-all"
        >
          Clear all
        </button>

        <button
          onClick={handleApply}
          disabled={loading}
          className={`bg-[#0C4B54] w-[50%] p-5 rounded-xl flex items-center justify-center text-white font-bold transition-all ${
            loading ? "opacity-70 cursor-not-allowed" : "hover:bg-[#0e5860]"
          }`}
        >
          {loading ? "Applying..." : "Apply"} <IoIosArrowForward className="ms-3" />
        </button>
      </div>
    </div>
  );




}
