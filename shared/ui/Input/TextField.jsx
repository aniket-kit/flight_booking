import React from "react";
import clsx from "clsx";

const TextField = ({
  error,
  helperText,
  startIcon,
  endIcon,
  className,
  ...other
}) => {
  return (
    <div className={clsx("flex flex-col", error && "text-red-500")}>
      <div
        className={clsx(
          "relative flex items-center h-12 px-2 gap-2 border rounded-md transition-all duration-200",
          error
            ? "bg-white border-transparent bg-clip-padding bg-gradient-to-r from-[#eb568c] to-[#ed5e76] p-[1px]"
            : "border-gray-300 focus-within:border-[#605DEC]",
          "bg-white"
        )}
      >
        {startIcon && <span className="flex items-center justify-center text-gray-600">{startIcon}</span>}
        <input
          type="text"
          className={clsx(
            "w-full border-none text-gray-800 text-base focus:outline-none placeholder:text-gray-400 bg-white"
          )}
          {...other}
        />
        {endIcon && <span className="flex items-center justify-center text-gray-600">{endIcon}</span>}
      </div>
      {helperText && (
        <p className={clsx("text-xs pl-1 mt-1", error ? "text-red-500" : "text-gray-400")}>
          {helperText}
        </p>
      )}
    </div>
  );
};

export default TextField;