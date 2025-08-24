import React from "react";

const UpgradeSeat = ({ onCancel, onConfirm }) => {
  return (
    <div className="max-w-[548px] min-h-[267px] rounded-xl p-10 flex flex-col gap-3">
      <h3 className="text-gray-900 text-xl font-semibold">Upgrade seat</h3>
      <p className="text-gray-400 text-lg">
        Upgrade your seat for only $199, and enjoy 45 percent more leg room, and
        seats that recline 40 percent more than economy.
      </p>
      <div className="flex gap-3 justify-end mt-3">
        <button onClick={onCancel} className="cursor-pointer text-[#605DEC] bg-white border rounded-md px-6 py-3 hover:bg-indigo-50">
          Cancel
        </button>
        <button onClick={onConfirm} className="cursor-pointer bg-[#605DEC] text-white border rounded-md px-6 py-3 hover:bg-[#1513A0]">Upgrade for $199</button>
      </div>
    </div>
  );
};

export default UpgradeSeat;
