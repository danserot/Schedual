import React from "react";

export default function CurrentDay() {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const today = new Date();
  const dayName = days[today.getDay()]; // getDay() returns 0–6

  return (
    <div className="p-4 text-xl font-bold">
      Today is: {dayName}
    </div>
  );
}
