import React from 'react'
import Image from 'next/image'
import { Review_data } from '@/assets/assets'

const Review = () => {
    return (
        <div className='mt-5 font-Nunito_Sans overflow-x-auto w-full'>
            <div className="mx-1 md:mx-12">
            <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-8 w-max md:w-full pr-4 pt-8 px-0 md:px-12 text-left items-center justify-center">
                {Review_data.map((testimonial, idx) => (
                    <div key={idx} className="max-w-sm w-full p-4 rounded-md">
                        <div className="flex items-center mb-3">
                            <Image src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full mr-3" />
                            <div>
                                <p className="font-semibold text-gray-500">{testimonial.name}</p>
                                <p className="text-sm text-gray-500">{testimonial.location} | {testimonial.date}</p>
                            </div>
                        </div>
                        <div className="flex space-x-1 mb-3 ml-13">
                            {[...Array(5)].map((_, i) => (
                                <svg
                                    key={i}
                                    className="w-4 h-4"
                                    fill={i < testimonial.stars ? '#4F46E5' : 'none'}
                                    stroke="#4F46E5"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                                    />
                                </svg>
                            ))}
                        </div>
                        <p className="text-[15px] text-gray-700 ml-14 pr-2">
                            {testimonial.text} <a href="#" className="text-blue-600">read more…</a>
                        </p>
                    </div>
                ))}
                </div>
                </div>


        </div>
    )
}

export default Review
