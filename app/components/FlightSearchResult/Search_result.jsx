import React from 'react'
import Navbar from '../Navbar'
import Search_bar from '../Search_bar'
import Image from 'next/image';
import { assets } from '@/assets/assets';
import FlightList from './FlightList';
import Price_grid from './Price_grid';
import FlightList_phone from './FlightList_phone';
import Price_gride_desktop from './Price_gride_desktop';

const filters = ['Max price', 'Shops', 'Times', 'Airlines', 'Seat class', 'More'];

const Search_result = () => {
  return (
    <>
      <div className='flex flex-col'>
        <Navbar />
        <Search_bar className='px-0 mt-30 md:w-[58%] mx-5 md:ml-16' />
        <div className="overflow-x-auto md:block w-full px-4 py-0 my-2 md:ml-12 ml-1 scrollbar-hide">
          <div className="flex gap-3 py-2 whitespace-nowrap">
            {filters.map((filter, index) => (
              <button
                key={index}
                className="border border-gray-400 text-black px-4 py-2 rounded-sm text-sm hover:bg-gray-50 hover:border-gray-700 flex items-center gap-1 shrink-0 cursor-pointer"
              >
                {filter}
                <Image src={assets.arrow_down} alt=''/>
              </button>
            ))}
          </div>
        </div>
        <div className='md:hidden'><Price_grid /></div>
        <div className='hidden md:block'>
          <FlightList />
        </div>
        <div className='md:hidden'><FlightList_phone /></div>
        <Price_gride_desktop/>
        
        
        

      </div>
    </>
  )
}

export default Search_result
