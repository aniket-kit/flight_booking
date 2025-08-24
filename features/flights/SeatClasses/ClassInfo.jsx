import Image from 'next/image';

export const ClassInfo = ({
  className = "",
  pros,
  title,
  description,
  img,
  selected,
}) => {
  const gradient =
    title === "Business"
      ? "bg-gradient-to-b from-[#5CD6C0] to-[#22C3A6]"
      : "bg-gradient-to-b from-[#605DEC] to-[#2A26D9]";

  const dividerColor =
    title === "Business" ? "bg-[#5CD6C0]" : "bg-[#605DEC]";

  return (
    <div className={`px-2 py-8 ${className}`}>
      <div className="flex justify-center">
        <Image src={img} alt={title} loading="lazy" className="w-full h-full" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex gap-4 text-gray-600">
          <h4>{title}</h4>
          {selected && (
            <div className={`text-white px-2 rounded ${gradient}`}>
              Selected
            </div>
          )}
        </div>

        <p className="text-gray-400 text-sm">{description}</p>

        <span className={`block h-1 w-8 opacity-50 ${dividerColor}`} />

        <ul className="flex flex-col gap-4 p-0">
          {pros.map((pro, index) => (
            <li
              key={title + index}
              className="flex gap-2 items-center text-gray-600"
            >
              <span className="flex items-center justify-center">
                {title === "Business" ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 12L10.2426 16.2426L18.7279 7.75736" stroke="#5CD6C0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="5" fill="#605DEC" />
                  </svg>

                )}
              </span>
              {pro}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
