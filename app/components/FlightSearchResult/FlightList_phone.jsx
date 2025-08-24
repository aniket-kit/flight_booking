'use client';

import React from 'react';
import { flights, airlineLogos } from './FlightList';
import Image from 'next/image';

const FlightList_phone = () => {
    return (
        <div className="bg-white font-Nunito_Sans px-4 py-2 md:hidden">
            <ul className="space-y-4">
                {flights.map((f, i) => (
                    <li key={i} className="border border-amber-50 rounded-lg p-3 shadow-sm">
                        <p className="text-sm font-semibold text-[#7C8DB0]">{f.airline}</p>

                        <div className="flex items-center gap-4 mt-2 my-2">
                            <Image
                                src={airlineLogos[f.airline]}
                                alt={f.airline}
                                className="w-8 h-8 object-contain"
                            />


                            <div className="flex justify-center items-center text-sm ml-10">
                                <div>
                                    <p className="text-lg font-semibold text-gray-900">{f.depart}</p>
                                    <p className="text-xs text-gray-500">BBI</p>
                                </div>

                                <div className="text-center mx-3">
                                    <p className="text-sm text-gray-500 border-b pb-0.5">{f.time}</p>
                                    <p className="text-xs text-gray-400 pt-0.5">{f.stops || 'Non-stop'}</p>
                                </div>

                                <div>
                                    <p className="text-lg font-semibold text-gray-900">{f.arrive}</p>
                                    <p className="text-xs text-gray-500">IXR</p>
                                </div>
                            </div>

                            <div className="flex justify-between items-center mt-3 ml-auto">
                                <div>
                                    <p className="text-lg font-bold text-gray-900">{f.price}</p>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default FlightList_phone;
