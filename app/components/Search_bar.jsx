import React from 'react'
import { useState, useEffect, useRef } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { assets } from '@/assets/assets';
import Image from 'next/image'
import { useRouter } from 'next/navigation';
import { Count } from '@/shared/ui/Input/Count';

const Search_bar = ({ className }) => {
  const [adults, setAdults] = useState(1);
  const [minors, setMinors] = useState(0);
  const [showPassenger, setShowPassenger] = useState(false);

  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState(null);
  const passengerRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (passengerRef.current && !passengerRef.current.contains(event.target)) {
        setShowPassenger(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSubmit = () => {
    router.push("/FlightsSeatSelection")
  }
  return (
    <div className={`w-[95vw] ${className}`}>

      <form className="bg-white rounded-sm max-w-6xl w-full space-y-3 md:space-y-0 md:flex md:items-center md:gap-0 justify-center border border-gray-300 drop-shadow-md shadow-gray-300">

        {/* From & To */}
        <div className="grid grid-cols-2 gap-px overflow-hidden w-full md:flex md:w-2/5 md:gap-2 bg-white z-10">
          <div className="md:p-2 p-3 md:w-1/2 border-r border-b border-gray-300 flex">
            <Image src={assets.departure} alt='' className='w-6 flex md:w-8' />
            <input
              type="text"
              required
              placeholder="From where?"
              className="outline-none text-sm w-full text-gray-700 placeholder:text-gray-400"
            />
          </div>
          <div className="md:p-2 p-3 md:border-r border-b  w-full md:w-1/2 border-gray-300 flex">
            <Image src={assets.arrival} alt='' className='w-6 flex md:w-8' />
            <input
              type="text"
              required
              placeholder="Where to?"
              className="outline-none text-sm w-full text-gray-700 placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Date */}
        <div className="md:p-2 p-3 md:border-r border-b w-full md:w-2/5 border-gray-300 bg-white flex">
          <Image src={assets.calender} alt='' className='w-6 md:w-7 flex m-1' />
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            dateFormat="yyyy-MM-dd"
            placeholderText='Depart'
            className="flex outline-none text-sm w-[89vw] md:w-[24vw] px-1 bg-white text-gray-700 placeholder:text-gray-400 cursor-pointer"
            autoComplete="off"
          />

        </div>

        {/* Passengers */}
        <div className="relative flex w-full sm:w-1/5" ref={passengerRef}>
          <div
            className="px-3 flex items-center gap-2 cursor-pointer"
            onClick={() => {
              setShowPassenger(!showPassenger);
            }}
          >
            <Image src={assets.person} className='flex md:w-7.5 w-6' alt='' />
            <span className="flex text-sm text-gray-600 w-[90vw] text-left">
              {`${adults} Adult${adults > 1 ? "s" : ""}${minors ? `, ${minors} Minor${minors > 1 ? "s" : ""}` : ""}`}
            </span>
          </div>

          {showPassenger && (
            <div className="absolute z-50 top-10 bg-white rounded-md shadow p-4 ">
              <div className="flex flex-col gap-2">
                <Count minval={1} name="Adults:" value={adults} getNewValue={setAdults} />
                <Count name="Minors:" value={minors} getNewValue={setMinors} />
              </div>
            </div>
          )}
        </div>
        {/* Submit */}
        <button
          type="submit"
          className="w-full md:mt-0 mt-1.5 bg-[#605DEC] text-white py-3 font-medium hover:bg-[#1513A0] transition md:w-auto md:px-6 z-10 rounded-sm cursor-pointer"
          onClick={handleSubmit}
        >
          Search
        </button>
      </form>
    </div>
  )
}

export default Search_bar
