import { useMemo, useState } from "react";
import "../styles/calendar.css";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function Calendar() {
  const [date, setDate] = useState(new Date());
  const today = useMemo(() => new Date(), []);

  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const days = useMemo(() => {
    const monthDays = [];

    for (let i = 0; i < firstDay; i += 1) {
      monthDays.push(null);
    }

    for (let i = 1; i <= daysInMonth; i += 1) {
      monthDays.push(i);
    }

    return monthDays;
  }, [daysInMonth, firstDay]);

  const changeMonth = (offset) => {
    setDate(new Date(currentYear, currentMonth + offset, 1));
  };

  return (
    <section className="calendar" aria-label="Academic calendar">
      <div className="calendar-header">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => changeMonth(-1)}
        >
          &lt;
        </button>
        <h2>
          {monthNames[currentMonth]} {currentYear}
        </h2>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => changeMonth(1)}
        >
          &gt;
        </button>
      </div>

      <div className="week-days">
        {weekDays.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      <div className="days">
        {days.map((day, index) => {
          const isToday =
            day === today.getDate() &&
            currentMonth === today.getMonth() &&
            currentYear === today.getFullYear();

          return (
            <div
              key={`${day || "blank"}-${index}`}
              className={isToday ? "calendar-day today" : "calendar-day"}
            >
              {day}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Calendar;
