'use client'
import { SelectedFlights } from "@/features/flights/SelectedFlights/SelectedFlights";
import { useParamsData } from "@/hooks/useParamsData";
import { PassengerForm } from "@/features/PassengerInfo/PassengerForm";
import { EmergencyForm } from "@/features/PassengerInfo/EmergencyForm"
import { BagForm } from "@/features/PassengerInfo/BagForm";
import { useRouter } from "next/navigation";
import { assets } from "@/assets/assets";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
const FlightsPassengerInfo = () => {
  const { data: paramsData, error } = useParamsData(null);
  // if(error||!paramsData){
  //   return <div>Error loading data</div>
  // }
  const formValues = { passengers: [], bags: [] };

  const passengersList = getPassengersList(
    paramsData?.searchValues.passengerCount
  );

  const router = useRouter();

  const handleFormSubmit = () => {
    const values = {
      selectedDates: paramsData?.searchValues.slectedDates,
      from: paramsData?.searchValues.from,
      to: paramsData?.searchValues.to,
      passengers: formValues.passengers,
      emergency: formValues.emergency,
      bags: formValues.bags,
      flights: paramsData?.selectedFlights,
    };
    sessionStorage.setItem("bookedFlights", JSON.stringify(values));
    router.push("/flights/select-seats");
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-[1440px] px-16 pt-27 [@media(max-width:768px)]:px-7 [@media(max-width:480px)]:px-4 mx-auto">
        <div className="grid md:grid-cols-[8fr_4fr] gap-5 ">
          <div>
            <h3 className="text-indigo-500 mb-4">Passenger information</h3>
            <p className="text-gray-400 mb-5">
              Enter the required information for each traveler and be sure that it
              exactly matches the government-issued ID presented at the airport.
            </p>

            <div className="flex flex-col gap-5">
              {passengersList?.map((ageGroup, i) => (
                <PassengerForm
                  key={i}
                  passengerNo={i + 1}
                  ageGroup={ageGroup}
                  getValues={(values) => {
                    formValues.passengers[i] = { ...values, ageGroup };
                  }}
                />
              ))}
              <EmergencyForm
                getValues={(values) => (formValues["emergency"] = values)}
              />
              <BagForm
                passengers={formValues.passengers}
                getValues={(values) => (formValues.bags = values)}
              />
            </div>

            <div className="flex gap-6 mt-10">
              <button className="cursor-pointer bg-white border rounded-md text-[#605DEC] hover:bg-indigo-50 py-2.5 px-5" >
                Save and close
              </button>
              <button className="cursor-pointer text-white border rounded-md bg-[#605DEC] hover:bg-[#1513A0] py-2.5 px-5" onClick={handleFormSubmit}>
                Select seats
              </button>
            </div>
          </div>

          <div className="pt-[76px]">
            <SelectedFlights flights={paramsData?.selectedFlights || []} />
            <Image src={assets.bags} className="w-auto [@media(min-width:430px)]:w-[400px] md:w-auto" alt="" />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const getPassengersList = (passengers) => {
  if (!passengers) return [];
  const passengerList = [];
  for (let i = 0; i < passengers.adults; i++) passengerList.push("Adult");
  for (let i = 0; i < passengers.minors; i++) passengerList.push("Minor");
  return passengerList;
};

export default FlightsPassengerInfo;