import { Count } from "@/shared/ui/Input/Count";
import { useEffect, useState } from "react";

export const BagForm = ({ passengers, values, getValues }) => {
  const [bags, setBags] = useState(values || []);
  useEffect(() => {
    // Ensure we have the same number of bag entries as passengers
    if (passengers.length > 0) {
      const initialBags = passengers.map((_, i) => bags[i] || 0);
      setBags(initialBags);
      getValues(initialBags);
    }
  }, [passengers]);
  return (
    <form className="mt-6">
      <h4 className="text-gray-600 mb-2">Bag information</h4>
      <p className="text-gray-400 text-lg mb-7">
        Each passenger is allowed one free carry-on bag and one personal item.
        First checked bag for each passenger is also free. Second bag check
        fees are waived for loyalty program members. See the{" "}
        <a
          href="/"
          target="_blank"
          className="text-indigo-500 hover:text-indigo-800"
        >
          full bag policy
        </a>
        .
      </p>

      <ul className="max-w-[500px] p-0 flex flex-col gap-4">
        {passengers.map((passenger, i) => (
          <li key={i} className="block">
            <div className="flex justify-between text-gray-400 mb-2">
              <h4>{`Passenger ${i + 1}`}</h4>
              <h4>Checked bags</h4>
            </div>
            <div className="flex justify-between text-gray-600">
              <h4>
                {`${passenger.firstName || "first"} ${passenger.lastName || "last"}`}
              </h4>
              <Count
                value={bags[i] || 0}
                getNewValue={(value) => {
                  bags[i] = value;
                  setBags([...bags]);
                  getValues(bags);
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </form>
  );
};
