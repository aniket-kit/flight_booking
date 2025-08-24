import { OperationButton } from "../Button/OperationButton";
export const Count = ({ name, value = 0, getNewValue, minval = 0 }) => {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="flex items-center justify-center text-gray-600 pr-5">
        {name}
      </span>
      <div className="flex items-center gap-4.5">
        <OperationButton
          variant="decrement"
          onClick={() => {
            getNewValue && getNewValue(value - 1 < minval ? minval : value - 1);
          }}
        />
        <span className="text-gray-600 text-[18px]">{value}</span>
        <OperationButton
          variant="increment"
          onClick={() => {
            getNewValue && getNewValue(value + 1);
          }}
        />
      </div>
    </div>
  );
};
