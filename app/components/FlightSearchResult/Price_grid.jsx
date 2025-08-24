import React, { useRef, useState } from 'react';

const data = [
  { date: 'Wed, Jun 18', price: '₹8,388' },
  { date: 'Thu, Jun 19', price: '₹5,686' },
  { date: 'Fri, Jun 20', price: '₹6,145' },
  { date: 'Sat, Jun 21', price: '₹5,222' },
  { date: 'Sun, Jun 22', price: '₹5,686' },
  { date: 'Mon, Jun 23', price: '₹5,170' },
  { date: 'Tue, Jun 24', price: '₹5,170' },
  { date: 'Wed, Jun 25', price: '₹5,170' },
];

const DateScroller = () => {
  const scrollRef = useRef(null);
  const [selected, setSelected] = useState(7);

  const scroll = (dir) => {
    const scrollAmount = 150;
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="md:relative bg-white rounded-sm shadow-sm flex items-center overflow-hidden m-2 text-sm">
      <button
        onClick={() => scroll('left')}
        className="flex h-auto px-1 bg-white z-10"
      >
        &#8592;
      </button>

      <div
        ref={scrollRef}
        className="flex overflow-x-auto scroll-smooth space-x-2 px-4 py-3"
      >
        {data.map((item, index) => (
          <div
            key={index}
            onClick={() => setSelected(index)}
            className={`min-w-[110px] text-center cursor-pointer border rounded p-2 ${
              selected === index
                ? 'text-blue-600 font-semibold border-blue-500 border-b-2'
                : 'text-gray-800 border-transparent'
            }`}
          >
            <div>{item.date}</div>
            <div>{item.price}</div>
          </div>
        ))}
      </div>

      <button
        onClick={() => scroll('right')}
        className="flex  h-auto px-2 bg-white z-10"
      >
        &#8594;
      </button>
    </div>
  );
};

export default DateScroller;
