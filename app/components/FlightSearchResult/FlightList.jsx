'use client';

import React from 'react';
import Image from 'next/image';
import { assets } from '@/assets/assets';

export const flights = [
  {
    time: '16h 45m',
    airline: 'Hawaiian Airlines',
    depart: '7:00',
    arrive: '4:15',
    stops: '1 stop',
    layover: '2h 45m in HNL',
    price: '$624',
  },
  {
    time: '18h 22m',
    airline: 'Japan Airlines',
    depart: '7:35',
    arrive: '12:15',
    stops: '1 stop',
    layover: '50m in HKG',
    price: '$663',
  },
  {
    time: '18h 04m',
    airline: 'Hawaiian Airlines',
    depart: '8:20',
    arrive: '2:15',
    stops: '1 stop',
    layover: '1h 50m in PVG',
    price: '$690',
  },
  {
    time: '18h 52m',
    airline: 'Delta',
    depart: '9:47',
    arrive: '4:17',
    stops: '1 stop',
    layover: '4h 05m in ICN',
    price: '$756',
  },
  {
    time: '16h 05m',
    airline: 'Hawaiian Airlines',
    depart: '11:15',
    arrive: '7:45',
    stops: 'Nonstop',
    layover: '',
    price: '$837',
  },
  {
    time: '15h 45m',
    airline: 'Japan Airlines',
    depart: '10:54',
    arrive: '8:15',
    stops: 'Nonstop',
    layover: '',
    price: '$839',
  },
];

export const airlineLogos = {
  'Hawaiian Airlines': assets.hawaiian_airline,
  'Japan Airlines': assets.japan_airline,
  'Delta': assets.delta_airline
};

const FlightList = () => {

  return (
    <div className="md:w-[60%] bg-white md:p-4 md:ml-12 ml-1 font-Nunito_Sans leading-8">
      <h2 className="text-lg font-semibold text-[#6E7491] mb-4 p-4">
        Choose a <span className="text-[#605DEC]">departing</span> flight
      </h2>

      <div className="border border-[#E9E8FC] rounded-lg shadow-sm overflow-y-auto scrollbar-hide p-2">
        <ul className="divide-y divide-gray-200">
          {flights.map((f, i) => (
            <li
              key={i}
              className={`flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 cursor-pointer transition hover:bg-[#F6F6FE]`}
            >
              {/* Time and Airline */}
              <div className="flex items-center gap-3 w-50">
                <Image
                  src={airlineLogos[f.airline]}
                  alt={f.airline}
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <p className="w-full text-sm  text-[#27273F]">{f.time}</p>
                  <p className="text-sm text-[#7C8DB0]">{f.airline}</p>
                </div>
              </div>

              {/* Departure & Arrival */}
              <div className="w-full md:w-[30%] text-sm text-[#27273F]">
                {f.depart}AM - {f.arrive}PM
              </div>

              {/* Stops & Layover */}
              <div className="w-full md:w-[25%] text-sm">
                <p className="text-gray-900">{f.stops}</p>
                {f.layover && (
                  <p className="text-gray-500">{f.layover}</p>
                )}
              </div>

              {/* Price */}
              <div className="w-full md:w-auto text-right">
                <p className="text-sm text-gray-900">{f.price}</p>
                <p className="text-sm text-gray-400">round trip</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-center mt-4">
        <button className="flex px-4 py-2 border border-indigo-500 text-indigo-600 rounded hover:bg-indigo-50 text-sm ml-auto">
          Show all flights
        </button>
      </div>
    </div>
  );
};

export default FlightList;
