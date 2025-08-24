import { usePlaneContext } from "@/context/PlaneContext";

export const EconomySeat = ({
  start = 0,
  xOffset = 0,
  available = true,
  rowNumber = 0,
  seatNumber = 0,
}) => {
  const { checkSeat, handleSeatSelection } = usePlaneContext();
  const checked = checkSeat([rowNumber, seatNumber]);

  return (
    <g
      transform={`translate(${start + xOffset * 27} 0)`}
      onClick={() => handleSeatSelection([rowNumber, seatNumber])}
      className="group cursor-pointer"
    >
      <rect
        x={1117}
        y={976}
        width={22}
        height={32}
        rx={4}
        className={`
          transition-all
          ${checked
            ? "fill-[url(#pink-gradient)]"
            : available
            ? "group-hover:fill-[#3D1B7A] fill-[url(#purple-gradient)]"
            : "fill-[#F6F6FE]"}
        `}
      />
      {checked && (
        <path
          d="M1122.73 991.757L1126.49 995.515L1134 988"
          stroke="#F6F6FE"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
};
