import React from "react";

export const OperationButton = ({ variant, ...other }) => {
    return (
        <button
            type="button"
            {...other}
            className={`flex items-center justify-center bg-[#FAFAFA] hover:bg-indigo-50 active:bg-indigo-100 rounded border-0 w-fit h-fit cursor-pointer transition-all duration-200
       `}
        >
            {variant === "increment" ? <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 15V9C15 8.44772 15.4477 8 16 8C16.5523 8 17 8.44772 17 9V15L23 15C23.5523 15 24 15.4477 24 16C24 16.5523 23.5523 17 23 17L17 17V23C17 23.5523 16.5523 24 16 24C15.4477 24 15 23.5523 15 23V17H9C8.44772 17 8 16.5523 8 16C8 15.4477 8.44772 15 9 15H15Z" fill="#605DEC" />
            </svg>
                : <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 15H23C23.5523 15 24 15.4477 24 16C24 16.5523 23.5523 17 23 17L9 17C8.44772 17 8 16.5523 8 16C8 15.4477 8.44772 15 9 15Z" fill="#605DEC" />
                </svg>
            }
        </button>
    );
};
