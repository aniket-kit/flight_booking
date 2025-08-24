'use client'
import { assets } from "@/assets/assets";
import Navbar from "../components/Navbar";
import FlightDeals from "../components/landing_page/FlightDeals";
import Footer from "../components/Footer";
import TravelGuides from "../components/landing_page/TravelGuides";
const Hotels = () => {
    return (
        <div>
            <Navbar />
            <div className="pt-20">
                <div
                    className="h-[700px] bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${assets.hotel_hero.src})` }}
                >
                    <h2 className="text-[112px] leading-[110px] text-white font-extrabold pt-[195px] text-center mt-0 max-[1100px]:text-[60px] max-[1100px]:leading-[58px] max-[1100px]:pt-[150px]">
                        Stay<span className="text-white/50 font-serif">.</span>{" "}
                        Relax<span className="text-white/50 font-serif">.</span>{" "}
                        Recharge<span className="text-white/50 font-serif">.</span>
                    </h2>
                </div>
                <div className='overflow-x-auto md:block flex w-full md:px-10 leading-8'>
                    <FlightDeals withPadding={false} />
                </div>
                <div className='mt-15 bg-[#02002C] overflow-x-auto md:block flex w-full md:px-10 leading-8'>
                    <TravelGuides />
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Hotels