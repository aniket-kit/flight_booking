// "use client";
import React, { useRef, useState, useEffect } from 'react';
import { assets } from '@/assets/assets'
import Image from 'next/image'
import SignupModal from '@/app/components/SignupModal';

const Navbar = () => {
    const sideMenuRef = useRef();
    const [showSignupModal, setShowSignupModal] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const openMenu = () => {
        setIsMenuOpen(true);
        sideMenuRef.current.style.transform = 'translateX(16rem)'
    }

    const closeMenu = () => {
        setIsMenuOpen(false);
        sideMenuRef.current.style.transform = 'translateX(-16rem)'
    }
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                sideMenuRef.current &&
                !sideMenuRef.current.contains(event.target) &&
                !event.target.closest('button')
            ) {
                closeMenu();
            }
        };

        if (isMenuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isMenuOpen]);

    return (
        <div className='bg-white leading-8'>
            <nav className='flex items-center justify-between w-full fixed py-4 z-50 px-6 md:px-8 bg-white'>
                <div className='flex items-center gap-4'>
                    <button className="block md:hidden" onClick={openMenu}>
                        <Image src={assets.menu_black} alt='' className='w-8 mb-1'></Image>
                    </button>
                    <a href='/'><Image src={assets.logo} alt='' className='w-24 md:w-28' /></a>
                </div>
                <ul className='hidden md:flex items-end justify-end gap-6 font-Nunito_Sans font-light text-[#7C8DB0] ml-auto mr-4'>
                    <li><a href='/' className='hover:text-[#1513A0]'>Flights</a></li>
                    <li><a href='/Hotels' className='hover:text-[#1513A0]'>Hotels</a></li>
                    <li><a href='' className='hover:text-[#1513A0]'>Packages</a></li>
                    <li><a href='' className='hover:text-[#1513A0]'>Sign in</a></li>
                </ul>

                <button
                    onClick={() => setShowSignupModal(true)}
                    className='cursor-pointer border px-5 py-2 bg-[#605DEC] text-white rounded-lg hover:bg-[#1513A0] '
                >
                    Sign up
                </button>

                <ul ref={sideMenuRef} className='flex md:hidden flex-col gap-4 py-20 px-10 fixed -left-64 top-0 bottom-9 w-64 h-screen bg-purple-50 transition duration-500 text-[#7C8DB0]'>

                    <div className='absolute right-6 top-6' onClick={closeMenu}>
                        <Image src={assets.close_black} alt='' className='w-6 cursor-pointer' />
                    </div>

                    <li><a className='font-Nunito_Sans' onClick={closeMenu} href='/'>Flights</a></li>
                    <li><a className='font-Nunito_Sans' onClick={closeMenu} href='/Hotels'>Hotels</a></li>
                    <li><a className='font-Nunito_Sans' onClick={closeMenu} href='#'>Packages</a></li>
                    <li><a className='font-Nunito_Sans' onClick={closeMenu} href='#'>Sign in</a></li>
                </ul>
            </nav>

            {showSignupModal && <SignupModal onClose={() => setShowSignupModal(false)} />}
        </div>
    );
};
export default Navbar;