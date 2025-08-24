"use client";
/* eslint-disable react-refresh/only-export-components */
import { Plane } from "@/features/flights/Plane/Plane";
import { SeatClasses } from "@/features/flights/SeatClasses/SeatClasses";
import PlaneContextProvider, { usePlaneContext } from "@/context/PlaneContext"
import { useEffect } from "react";
import { useRouter } from 'next/navigation';
import Navbar from "../components/Navbar";

const getLetter = (num) => {
    return String.fromCharCode(65 + num);
};

const FlightsSeatSelection = () => {
    const bookedFlights = "book";
    // const bookedFlights = JSON.parse(sessionStorage.getItem("bookedFlights") || "");

    const {
        selectedSeats,
        currentSeatsArray,
        departing,
        selectedClass,
        setDeparting,
        setPassengersCount,
    } = usePlaneContext();

    const router = useRouter();
    useEffect(() => {
        if (bookedFlights.passengers?.length) {
            setPassengersCount(bookedFlights.passengers.length);
        }
    }, [bookedFlights.passengers?.length, setPassengersCount]);

    const currentPassenger =
        bookedFlights.passengers?.[
        currentSeatsArray.length - 1 < 0 ? 0 : currentSeatsArray.length - 1
        ];

    const currentSeat =
        currentSeatsArray[
            currentSeatsArray.length - 1 < 0 ? 0 : currentSeatsArray.length - 1
        ]?.split("-");

    const currentSeatName =
        (currentSeat && currentSeat[0] + getLetter(+currentSeat[1] - 1)) || "--";

    const checkComplete = () => {
        let flag = false;
        if (selectedSeats.departing.length === bookedFlights.passengers?.length) {
            if (bookedFlights.flights?.length === 1) {
                flag = true;
            } else {
                flag =
                    selectedSeats.arriving.length === bookedFlights.passengers?.length;
            }
        }
        return flag;
    };

    const handleFormSubmit = () => {
        if (!checkComplete()) return;
        localStorage.setItem(
            "bookedFlights",
            JSON.stringify({ ...bookedFlights, selectedSeats })
        );
        router.push("/flights/payment");
    };

    return (
        <div className="relative mx-auto overflow-x-clip [@media(max-width:930px)]:flex [@media(max-width:930px)]:flex-col-reverse">
            <Navbar />
            <div className="w-1/2 absolute left-0 top-0 z-10 [@media(max-width:930px)]:relative [@media(max-width:930px)]:w-full [@media(max-width:930px)]:overflow-x-clip">
                <div className="w-[150vw] min-w-[2000px] absolute left-1/2 transform -translate-x-1/2 [@media(max-width:930px)]:top-[-120px]">
                    <Plane />
                </div>
            </div>
            <div className="fixed right-0 top-0 w-1/2 z-5000 overflow-y-auto h-screen overflow-x-auto [@media(max-width:930px)]:relative [@media(max-width:930px)]:w-full [@media(max-width:930px)]:z-100 [@media(max-width:930px)]:h-fit scrollbar-hide">
                <SeatClasses
                    from={bookedFlights?.from}
                    to={bookedFlights?.to}
                    selectedDates={bookedFlights?.selectedDates}
                    flights={bookedFlights?.flights}
                    departing={departing}
                    setDeparting={setDeparting}
                    selectedClass={selectedClass}
                >
                    <div className="flex flex-col sm:flex-row justify-between border-t border-gray-200 p-4 gap-4 lg:gap-0">
                        <div>
                            <p className="text-sm font-medium text-gray-400">
                                Passenger {currentSeatsArray.length <= 1 ? 1 : currentSeatsArray.length}
                            </p>
                            <p className="text-lg font-medium text-gray-600">
                                {currentPassenger?.firstName + " " + currentPassenger?.lastName}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-400">Seat number</p>
                            <p className="text-lg font-medium text-gray-600">{currentSeatName}</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="cursor-pointer bg-white border rounded-md text-[#605DEC] hover:bg-indigo-50 px-5 py-2.5">
                                Save and close
                            </button>
                            <button className="cursor-pointer text-white border rounded-md bg-[#605DEC] hover:bg-[#1513A0] px-5 py-2.5" onClick={handleFormSubmit} disabled={!checkComplete}>
                                Next flight
                            </button>
                        </div>
                    </div>
                </SeatClasses>
            </div>
        </div>
    );
};

export default function main() {
    return (
        <PlaneContextProvider>
            <FlightsSeatSelection />
        </PlaneContextProvider>
    );
}