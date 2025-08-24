'use client'
import Banner from "./components/Banner";
import Header from "./components/landing_page/Header";
import Navbar from "./components/Navbar";
import { useState } from 'react';
import ToastConfirm from "./components/ToastConfirm";
import Footer from "./components/Footer";
import Search_result from "./components/FlightSearchResult/Search_result";

export default function Home() {
  const [showBanner, setShowBanner] = useState(true);
  const [showToast, setShowToast] = useState(true);

  return (
    <>
      {showBanner && <Banner onClose={() => setShowBanner(false)} />}
      <div
        className={`transition-all duration-300 ${showBanner ? "mt-23 [@media(max-width:430px)]:mt-30 sm:mt-20 md:mt-14" : "mt-0"
          }`}
      ></div>
      <Navbar />
      <Header />
      {showToast && <ToastConfirm onClose={() => setShowToast(false)} />}
      <Footer />

      {/* <Search_result/> */}
      </>
    
  );
}
