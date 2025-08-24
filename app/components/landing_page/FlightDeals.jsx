import { FlightDeals_data } from '@/assets/assets';
import Image from 'next/image';
import React from 'react';

const FlightDeals = ({ withPadding = true }) => {
  return (
    <div className={`px-4 ${withPadding ? 'md:pt-25 lg:pt-70' : ''} z-0 font-Nunito_Sans`}>
      <div className="flex justify-between items-center m-2">
        <h2 className="hidden md:text-2xl md:block font-semibold text-gray-500 mb-6 mt-10">
          Find your next adventure with these{' '}
          <span className="text-[#605DEC] cursor-pointer">flight deals</span>
        </h2>
        <a href="#" className="z-15 text-m md:text-lg text-blue-500 hover:underline ml-auto mt-2">
          All →
        </a>
      </div>

      {/* Outer wrapper to prevent overflow cutoff */}
        {/* Flex on small screens, grid on medium screens */}
        <div className="flex md:grid md:grid-cols-3 gap-6 md:gap-12  w-max md:w-full scrollbar-hide">
          {FlightDeals_data.map((item, index) => (
            <div
              key={index}
              className={`flex-shrink-0 w-[60vw] sm:w-[300px] md:w-auto bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-all duration-300 ${
              index === 3 ? 'md:col-span-3' : ''
              }`}
            >
              {/* Image section */}
              <div className="relativ relative w-full h-[250px] md:h-[350px] lg:h-[390px] ">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover filter [filter:contrast(200%) saturate(110%);]"
                />
              </div>

              {/* Details section */}
              <div className="p-5">
                <div className="flex justify-between items-center mb-1">
                  <p className="flex font-sm text-[14px] text-gray-800">
                    {item.title.replace(item.city, '')}
                    <span className="text-blue-600 font-medium"> {item.city}</span>
                  </p>
                  <span className="text-[14px] font-semibold text-gray-800">
                    {item.price}
                  </span>
                </div>
                <p className="flex text-gray-500 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
    </div>
  );
};

export default FlightDeals;
