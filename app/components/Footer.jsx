import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'
const Footer = () => {
    return (
        <div className='text-sm font-light text-[#7C8DB0] font-Nunito_Sans'>
            <div className='flex flex-col [@media(max-width:450px)]:mx-10 lg:grid grid-cols-[1fr_4fr] mt-25 mx-25'>
                <div className='pb-10'>
                    <a href='/'><Image src={assets.logo} className='w-25' alt='' /></a>
                </div>
                <div className='flex flex-col lg:grid-cols-4 justify-between sm:grid grid-cols-2 gap-10'>
                    <div>
                        <p className='font-bold mb-4'>About</p>
                        <ul className='flex flex-col gap-4'>
                            <li>About Tripma</li>
                            <li>How it works</li>
                            <li>Careers</li>
                            <li>Press</li>
                            <li>Blog</li>
                            <li>Forum</li>
                        </ul>
                    </div>
                    <div>
                        <p className='font-bold mb-4'>Partner with us</p>
                        <ul className='flex flex-col gap-4 '>
                            <li>Partnership programs</li>
                            <li>Affiliate program</li>
                            <li>Connectivity partners</li>
                            <li>Promotions and events</li>
                            <li>Integrations</li>
                            <li>Community</li>
                            <li>Loyalty program</li>
                        </ul>
                    </div>
                    <div>
                        <p className='font-bold mb-4'>Support</p>
                        <ul className='flex flex-col gap-4 '>
                            <li>Help Center</li>
                            <li>Contact us</li>
                            <li>Privacy policy</li>
                            <li>Terms of service</li>
                            <li>Trust and safety</li>
                            <li>Accessibility</li>
                        </ul>
                    </div>
                    <div>
                        <p className='font-bold mb-4'>Get the app</p>
                        <ul className='flex flex-col gap-4 '>
                            <li>Tripma for Android</li>
                            <li>Tripma for iOS</li>
                            <li>Mobile site</li>
                            <li><Image src={assets.app_store} className='h-auto w-27' alt='' /></li>
                            <li><Image src={assets.google_play} className='h-auto w-27' alt='' /></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className='bg-[#7C8DB0] h-[1px] mt-14'></div>
            <div className='flex flex-col sm:flex-row sm:justify-between gap-4 my-7 mx-10 [@media(min-width:450px)]:mx-25'>
                <div className='flex flex-row gap-5'>
                    <Image className='w-5' src={assets.twitter} alt='Twitter' />
                    <Image className='w-5' src={assets.instagram} alt='Instagram' />
                    <Image className='w-5' src={assets.facebook} alt='Facebook' />
                </div>
                <p>© {new Date().getFullYear()} Tripma incorporated</p>
            </div>

        </div>
    )
}

export default Footer
