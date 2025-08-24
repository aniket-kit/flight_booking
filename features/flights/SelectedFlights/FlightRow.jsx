export const FlightRow = ({ flight }) => {
  return (
    <div className="relative flex justify-between gap-2 p-2 text-gray-900 after:content-[''] after:absolute after:left-0 after:bottom-[-8px] after:h-px after:w-full after:bg-purple-100 last:after:hidden">
      <div className="flex flex-col gap-1">
        <img src={flight.logo} alt="" className="w-10 h-10" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-medium">{flight.airline}</p>
        <p className="text-gray-400">{flight.flightNumber}</p>
      </div>
      <div className="flex flex-col gap-1 items-end">
        <p>{flight.duration}</p>
        <p>{flight.time}</p>
        <div className="text-gray-400 flex flex-col gap-1">
          {flight.stops?.map((ele, i) => (
            <p key={"stop" + i}>
              {ele.duration} in {ele.name}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};
