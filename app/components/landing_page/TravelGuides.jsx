// import { TravelGuides_data } from '@/assets/assets';
// import Image from 'next/image';
// import React from 'react';

// export default function TravelGuides() {
//   return (
//     <div className="bg-[#02002C] py-12 px-14 text-white">
//       <h2 className="text-5xl font-bold mb-2">Explore travel guides</h2>
//       <p className="text-lg mb-10">Explore travel guides</p>

//       <div className="grid gap-10 md:grid-cols-3">
//         {TravelGuides_data.map((guide, index) => (
//           <div
//             key={index}
//             className="bg-[#02002C] overflow-hidden shadow-lg"
//           >
//             <div className="rounded-xl overflow-hidden relative w-full h-[250px] md:h-[350px] lg:h-[390px]">
//               <Image
//                 src={guide.image}
//                 alt={guide.title}
//                 fill
//                 className="object-cover"
//               />
//             </div>

//             <div className="p-4">
//               <h3 className="font-semibold text-lg">{guide.title}</h3>
//               <p className="text-sm text-gray-300">{guide.desc}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import { TravelGuides_data } from '@/assets/assets';
import Image from 'next/image';
import React from 'react';

export default function TravelGuides() {
  return (
    <div className="py-12 px-4 text-white">
      <h2 className="text-3xl md:text-5xl font-bold mb-2">Explore travel guides</h2>
      <p className="text-lg mb-10">Explore travel guides</p>

      {/* Side scroll on mobile, grid on md+ */}
      <div className="flex md:grid md:grid-cols-3 gap-6 md:gap-10 overflow-x-auto scrollbar-hide w-max md:w-full">
        {TravelGuides_data.map((guide, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[60vw] sm:w-[300px] md:w-auto bg-[#02002C] overflow-hidden shadow-lg"
          >
            <div className="rounded-xl overflow-hidden relative w-full h-[250px] md:h-[350px] lg:h-[390px]">
              <Image
                src={guide.image}
                alt={guide.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-4">
              <p className="font-semibold text-lg">{guide.title}</p>
              <p className="text-sm text-gray-300">{guide.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
