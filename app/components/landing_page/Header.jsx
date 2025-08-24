'use client';

import { assets } from '@/assets/assets';
import Image from 'next/image';
import Search_bar from '../Search_bar';
import FlightDeals from './FlightDeals';
import Explore from './Explore';
import Review from './Review';


const Header = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute top-20 left-0 w-full z-0 hidden md:block">
        <Image
          src={assets.world_map}
          alt="World Map"
          className="mx-auto object-contain opacity-10"
        />
      </div>

      {/* Foreground Content */}
      <div className="flex flex-col z-1 md:mt-30 mt-0 items-center justify-center">
        <h1 className="hidden md:block text-5xl sm:text-[85px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 font-Nunito_Sans">
          It’s more than<br />just a trip
        </h1>
        <Search_bar className='flex mt-10 justify-center'/>
        {/* <FlightDeals/> */}

      </div>
      <div className='overflow-x-auto md:block flex w-full md:px-10 z-0 leading-8'>
        <FlightDeals />
      </div>
      <div className='overflow-x-auto md:block flex w-full md:px-10 z-0 leading-8'>
        <Explore />

      </div>
      <a href="/Hotels"><button className='border border-white p-3 my-10 md:my-15 text-sm md:text-md bg-[#605DEC] text-white rounded-sm hover:bg-[#1513A0] leading-8 cursor-pointer'>Explore more stays</button></a>
      <h3 className='font-semibold  text-gray-500'>What <span className='text-[#605DEC]'> Tripma </span> user are saying</h3>
      <Review />
    </div>
  );
};

export default Header;
