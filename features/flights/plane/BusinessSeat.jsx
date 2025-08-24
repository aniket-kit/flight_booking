import { usePlaneContext } from "@/context/PlaneContext";
import UpgradeSeat from "../UpgradeSeat/UpgradeSeat";
import { useState } from "react";
import { Modal } from "@/shared/ui/Modal"

export const BusinessSeat = ({
  xOffset = 0,
  available = true,
  rowNumber = 0,
  seatNumber = 0,
}) => {
  const {
    checkSeat,
    handleSeatSelection,
    upgradeConfirmed,
    setUpgradeConfirmed,
  } = usePlaneContext();

  const checked = checkSeat([rowNumber, seatNumber]);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  return (
    <>
      <g
        transform={`translate(${xOffset * 38} 0)`}
        onClick={() => {
          if (!upgradeConfirmed) {
            setShowUpgradeModal(true);
          } else {
            handleSeatSelection([rowNumber, seatNumber]);
          }
        }}
        className={`group cursor-pointer`}
      >
        <rect
          x={1121}
          y={630}
          width={30}
          height={40}
          rx={4}
          className={`
            transition-all
            ${checked ? "fill-[url(#pink-gradient)]" : available ? "group-hover:fill-[#009B7F] fill-[url(#turquoise-gradient)]" : "fill-[#F6F6FE]"}
          `}
        />
        {checked && (
          <path
            d="M1130.73 649.757L1134.49 653.515L1142 646"
            stroke="#F6F6FE"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </g>
      <foreignObject>
        <Modal opened={showUpgradeModal} setOpened={setShowUpgradeModal}>
          <UpgradeSeat
            onConfirm={() => {
              setShowUpgradeModal(false);
              setUpgradeConfirmed(true);
              handleSeatSelection([rowNumber, seatNumber]);
            }}
            onCancel={() => {
              setShowUpgradeModal(false);
            }}
          />
        </Modal>
      </foreignObject>
    </>
  );
};