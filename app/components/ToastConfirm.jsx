import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'
const ToastConfirm = ({onClose}) => {
    return (
        <div className='fixed z-20 bottom-15 left-10 w-[315px] border rounded-lg border-[#605DEC] bg-[#F6F6FE]'>
            <div className='flex p-3 gap-4'>
                <div className='text-[#605DEC] text-md'>By using our site, you agree to eat our cookies.</div>
                <Image onClick={onClose} className='w-6 h-6 mt-2 mr-2 cursor-pointer' src={assets.close_black} alt='' />
            </div>
            <div className='flex justify-center mx-2 pb-4 gap-2'>
                <button onClick={onClose} className='bg-[#605DEC] text-white py-1.5 px-3 border rounded-md cursor-pointer'>Accept cookies</button>
                <button className='text-[#605DEC] py-1.5 px-3 cursor-pointer'>Go to settings</button>
            </div>
        </div>
    )
}

export default ToastConfirm