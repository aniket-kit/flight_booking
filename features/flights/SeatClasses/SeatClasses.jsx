import clsx from "clsx";
import { ClassInfo } from "./ClassInfo";
import { assets } from '@/assets/assets';
import Image from 'next/image';

export const SeatClasses = ({
  className,
  children,
  selectedClass,
  from,
  to,
  selectedDates,
  flights,
  departing,
  setDeparting,
}) => {
  const departureDate = new Date(selectedDates?.[0] || "");
  const arrivalDate = new Date(selectedDates?.[1] || "");

  return (
    <div className={clsx("min-h-screen flex flex-col relative pt-[70px] sm:pt-0", className)}>
      {/* HEADER */}
      <div className="sticky top-0 z-[100] bg-gray-900 text-white flex flex-row">
        <div className="flex flex-1 items-center justify-center px-6 py-5 gap-4 sm:gap-0">
          <div className="pr-6 text-2xl font-extrabold">{from?.toUpperCase()}</div>
          <div className="flex items-center justify-center">
            <Image src={assets.arrowright} className="[&>path]:stroke-white" alt=""/>
          </div>
          <div className="pl-6 text-2xl font-extrabold">{to?.toUpperCase()}</div>
        </div>

        {/* PROGRESS STEPS */}
        <div
          className={clsx(
            "flex-1 px-6 py-5 cursor-pointer hover:bg-gray-700",
            departing ? "bg-indigo-700" : ""
          )}
          aria-selected={departing}
          onClick={() => !departing && setDeparting?.(true)}
        >
          <p>
            {departureDate.toDateString().split(" ").splice(1, 2).join(" ")}{" "}
            <span className="text-gray-400">|</span> {flights?.[0]?.time}
          </p>
          <p className="text-xs text-indigo-100 mt-1">Departing</p>
        </div>

        {selectedDates?.length === 2 && (
          <div
            className={clsx(
              "flex-1 px-6 py-5 cursor-pointer hover:bg-gray-700",
              !departing ? "bg-indigo-700" : ""
            )}
            aria-selected={!departing}
            onClick={() => departing && setDeparting?.(false)}
          >
            <p>
              {arrivalDate.toDateString().split(" ").splice(1, 2).join(" ")}{" "}
              <span className="text-gray-400">|</span> {flights?.[1]?.time}
            </p>
            <p className="text-xs text-indigo-100 mt-1">Arriving</p>
          </div>
        )}
      </div>

      {/* COMPARISON */}
      <div className="flex sm:flex-row flex-col gap-6 flex-1 px-4 bg-white/30 backdrop-blur-lg">
        <ClassInfo
          img={assets.Economy_Seats}
          title="Economy"
          selected={selectedClass === "Economy"}
          pros={economyPros}
          description="Rest and recharge during your flight with extended leg room, personalized service, and a multi-course meal service"
        />
        <ClassInfo
          img={assets.Business_Seats}
          title="Business"
          selected={selectedClass === "Business"}
          pros={businessPros}
          description="Rest and recharge during your flight with extended leg room, personalized service, and a multi-course meal service"
        />
      </div>

      {/* FOOTER */}
      <div className="sticky bottom-0 bg-white w-full">
        {children}
      </div>
    </div>
  );
};

const economyPros = [
  "Built-in entertainment system",
  "Complimentary snacks and drinks",
  "One free carry-on and personal item",
];

const businessPros = [
  "Extended leg room",
  "First two checked bags free",
  "Priority boarding",
  "Personalized service",
  "Enhanced food and drink service",
  "Seats that recline 40% more than economy",
];
