'use client';

import { useRouter } from 'next/navigation';
const temp = () => {
  const router = useRouter();

  const handleSelectFlight = () => {
    const flightData = {
      from: "DEL",
      to: "MUM",
      selectedFlights: [
        {
          id: "AI203",
          logo: "/logos/airindia.png",
          airline: "Air India",
          duration: "2h 10m",
          time: "09:00 - 11:10",
          stops: [{ name: "Nonstop", duration: "" }],
          price: {
            subtotal: 4000,
            taxes: 600,
            total: 4600
          },
          flightType: "Economy"
        }
      ],
      searchValues: {
        selectedDates: ["2025-06-20"],
        from: "DEL",
        to: "MUM",
        passengerCount: {
          adults: 2,
          minors: 1
        }
      }
    };

    const encoded = encodeURIComponent(JSON.stringify(flightData));
    router.push(`/FlightsPassengerInfo?data=${encoded}`);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Choose Your Flight</h1>

      {/* Replace this with actual flight UI if needed */}
      <div className="border p-4 mb-4 rounded shadow">
        <p><strong>Air India</strong> | DEL to MUM | ₹4600</p>
        <p>9:00 AM → 11:10 AM</p>
      </div>

      <button
        onClick={handleSelectFlight}
        className="px-4 py-2 bg-indigo-600 text-white rounded"
      >
        Continue to Passenger Info
      </button>
    </div>
  );
};

export default temp;
