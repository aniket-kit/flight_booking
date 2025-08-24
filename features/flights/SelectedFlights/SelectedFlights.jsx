import { FlightRow } from "./FlightRow";

export const SelectedFlights = ({ flights }) => {
  return (
    <div className="py-4 flex flex-col gap-4 w-full">
      <div className="border border-purple-100 rounded-xl flex flex-col gap-4">
        {flights.map((flight) => (
          <FlightRow flight={flight} key={"f12" + flight.id} />
        ))}
      </div>
      <div className="flex flex-col gap-2 items-end">
        <p className="w-52 text-gray-900 flex gap-12 justify-between items-end">
          <span className="block text-right">Subtotal</span>
          <span className="block text-right">
            $
            {`${flights.reduce(
              (old, current) => old + (current.price?.subtotal || 0),
              0
            )}`}
          </span>
        </p>
        <p className="w-52 text-gray-900 flex gap-12 justify-between items-end">
          <span className="block text-right">Taxes and Fees</span>
          <span className="block text-right">
            $
            {`${flights.reduce(
              (old, current) => old + (current.price?.taxes || 0),
              0
            )}`}
          </span>
        </p>
        <p className="w-52 text-gray-900 flex gap-12 justify-between items-end">
          <span className="block text-right">Total</span>
          <span className="block text-right">
            $
            {`${flights.reduce(
              (old, current) => old + (current.price?.total || 0),
              0
            )}`}
          </span>
        </p>
      </div>
    </div>
  );
};
