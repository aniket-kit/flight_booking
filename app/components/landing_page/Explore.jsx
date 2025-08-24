import { Explore_data } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Explore = () => {
  return (
    <div className="px-4 z-0 font-Nunito_Sans">
      <div className="flex justify-between items-center m-2">
        <h2 className="hidden md:text-2xl md:block font-semibold text-gray-500 mb-6 mt-10">
          Explore unique{' '}
          <span className="text-[#22C3A6] cursor-pointer">places to stay</span>
        </h2>
        <a href="#" className="z-15 text-m md:text-lg text-blue-500 hover:underline ml-auto mt-2">
          All →
        </a>
      </div>

      <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-6 md:gap-12 w-full scrollbar-hide pb-2">
        {Explore_data.map((item, index) => (
          <div
            key={index}
            className={`flex-shrink-0 w-[60vw] sm:w-[300px] md:w-auto bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-all duration-300 ${
              index === 3 ? 'md:col-span-3' : ''
            }`}
          >
            <div className="relative w-full h-[220px] sm:h-[250px] md:h-[350px] lg:h-[390px]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover filter [filter:contrast(200%) saturate(110%);]"
              />
            </div>

            <div className="p-5">
              <div className="flex justify-between items-center mb-1">
                <p className="flex font-sm text-[14px] text-gray-800">
                  {item.title.replace(item.city, '')}
                  <span className="text-[#22C3A6] font-medium">&nbsp;{item.city}</span>
                </p>
              </div>
              <p className="flex text-left text-gray-500 text-sm truncate-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
      

    </div>
  )
}

export default Explore
