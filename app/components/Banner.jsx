import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'
const Banner = ({onClose}) => {
    // const bannerRef = useRef();
    // const closeBanner = () => {
    //     bannerRef.current.style.transform = 'translateY(-3.5rem)'
    // }
    return (
        <div className='fixed top-0 flex items-center justify-center w-full bg-[#605DEC] px-15 py-4 z-15'>
            <div className='text-white text-center'>Join Tripma today and save up to 20% on your flight using code TRAVEL at checkout. Promotion valid for new users only.</div>
            <div className='absolute right-4 flex items-center cursor-pointer' onClick={onClose}>
                <Image src={assets.x_close} className='w-7 h-auto' alt='' />
            </div>

        </div>
    )
}

export default Banner
