'use client'
import { createContext, useState, useContext } from "react";
import React from "react";

const checkSeatClass = (selectedSeats) => {
  let newClass = "Economy";
  selectedSeats.every((seat) => {
    const seatArr = seat.split("-");
    if (+seatArr[0] < 5) {
      newClass = "Business";
      return false;
    }
    return true;
  });
  return newClass;
};

export const PlaneContext = createContext(null);

const PlaneContextProvider = ({ children }) => {
  const [selectedSeats, setSelectedSeats] = useState({
    departing: [],
    arriving: [],
  });
  const [upgradeConfirmed, setUpgradeConfirmed] = useState(false);
  const [passengersCount, setPassengersCount] = useState(1);
  const [departing, setDeparting] = useState(true);
  const [selectedClass, setSelectedClass] = useState("Economy");

  const checkSeat = (seat) => {
    const selected = selectedSeats[departing ? "departing" : "arriving"];
    return selected.includes(seat.join("-"));
  };

  const handleSeatSelection = (clicked) => {
    setSelectedSeats((old) => {
      const clickedSeat = clicked.join("-");
      const currentArr = old[departing ? "departing" : "arriving"];
      let newArr = [...currentArr];
      if (currentArr.find((val) => val === clickedSeat)) {
        newArr = currentArr.filter((val) => val !== clickedSeat);
      } else {
        if (currentArr.length >= passengersCount) {
          newArr.pop();
        }
        newArr.push(clickedSeat);
      }
      setSelectedClass(checkSeatClass(newArr));
      return { ...old, [departing ? "departing" : "arriving"]: newArr };
    });
  };

  return (
    <PlaneContext.Provider
      value={{
        selectedSeats,
        handleSeatSelection,
        departing,
        setDeparting,
        upgradeConfirmed,
        setUpgradeConfirmed,
        selectedClass,
        checkSeat,
        setPassengersCount,
        currentSeatsArray: selectedSeats[departing ? "departing" : "arriving"],
      }}
    >
      {children}
    </PlaneContext.Provider>
  );
};

export default PlaneContextProvider;

// eslint-disable-next-line react-refresh/only-export-components
export const usePlaneContext = () => {
  const context = useContext(PlaneContext);
  if (!context) {
    throw new Error("usePlaneContext must be used within a PlaneContextProvider");
  }
  return context;
};
