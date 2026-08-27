import {
  ChevronLeft,
  ChevronRight,
  MousePointerClick,
  Users,
} from "lucide-react";
import React, { useState } from "react";

const DateReservation = () => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Generate available times
  const availableTimes = [
    "12:00 PM",
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "2:30 PM",
    "5:00 PM",
    "5:30 PM",
    "6:00 PM",
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
  ];

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const handleDateSelect = (selectedDate) => {
    setDate(formatDate(selectedDate));
    setShowDatePicker(false);
    setShowTimePicker(true);
  };

  const handleTimeSelect = (selectedTime) => {
    setTime(selectedTime);
    setShowTimePicker(false);
  };

  const handleBookNow = () => {
    alert(
      `Booking confirmed!\nDate: ${date}\nTime: ${time}\nGuests: ${guests}`
    );
  };

  const handleAddToWishlist = () => {
    alert(
      `Added to wishlist!\nDate: ${date}\nTime: ${time}\nGuests: ${guests}`
    );
  };

  const getCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    // First day of the month
    const firstDay = new Date(year, month, 1);
    // Last day of the month
    const lastDay = new Date(year, month + 1, 0);

    // Get the day of the week of the first day (0-6)
    const firstDayOfWeek = firstDay.getDay();

    // Array to hold all calendar days
    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const prevMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() - 1);
    setCurrentMonth(newMonth);
  };

  const nextMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + 1);
    setCurrentMonth(newMonth);
  };

  const isToday = (day) => {
    const today = new Date();
    return (
      day.getDate() === today.getDate() &&
      day.getMonth() === today.getMonth() &&
      day.getFullYear() === today.getFullYear()
    );
  };

  const isPastDate = (day) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return day < today;
  };

  return (
    <div className="p-4">
      <div className="  p-4 rounded-md border ">
        <div className="flex flex-col items-center">
          <h2 className="text-xl  py-2 font-[anton]">Reserve a table</h2>

          <p className="font-medium text-lg py-2">Todays offer: 20%</p>
          <p className="font-medium text-lg  py-2">Available bookings: 15</p>

          <div className="w-full mb-4">
            <button
              className="bg-white shadow text-gray-700 p-2 py-4 rounded-md w-full text-center relative"
              onClick={() => setShowDatePicker(!showDatePicker)}
            >
              {date && time ? (
                <span className="flex items-center gap-4 justify-center">
                  <span className="text-sm text-brand font-semibold">
                    {" "}
                    {date} | {time}
                  </span>
                  <MousePointerClick className="w-6 h-6 " color="#000" />
                </span>
              ) : date ? (
                date
              ) : (
                <span className="flex items-center gap-4 justify-center">
                  <span className="text-sm">Select a date & time</span>
                  <MousePointerClick className="w-6 h-6 " color="#000" />
                </span>
              )}
            </button>

            {showDatePicker && (
              <div className="absolute bg-white shadow-lg p-2 mt-1 z-10 w-64 rounded-md">
                <div className="flex justify-between items-center mb-2">
                  <button
                    onClick={prevMonth}
                    className="p-1 bg-gray-100 rounded-full"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div>
                    {currentMonth.toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                  <button
                    onClick={nextMonth}
                    className="p-1 bg-gray-100 rounded-full"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 mb-2 rounded-md">
                  {daysOfWeek.map((day) => (
                    <div key={day} className="text-center text-xs font-medium">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1 rounded-md">
                  {getCalendarDays().map((day, index) => (
                    <div key={index} className="text-center rounded-md">
                      {day && (
                        <button
                          className={`w-6 h-6 text-xs rounded-full ${
                            isToday(day)
                              ? "bg-blue-600 text-white"
                              : isPastDate(day)
                              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                              : "hover:bg-gray-300"
                          }`}
                          onClick={() =>
                            !isPastDate(day) && handleDateSelect(day)
                          }
                          disabled={isPastDate(day)}
                        >
                          {day.getDate()}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showTimePicker && (
              <div className="absolute bg-white shadow-lg p-2 mt-1 z-10 max-h-64 rounded-md overflow-y-auto w-64">
                <div className="grid grid-cols-3 gap-1">
                  {availableTimes.map((t, index) => (
                    <button
                      key={index}
                      className="bg-gray-100 hover:bg-gray-300 p-2 rounded text-xs"
                      onClick={() => handleTimeSelect(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="w-full mb-4">
            <button className="bg-white p-2 py-4 rounded-md w-full text-center">
              <div className="flex items-center justify-between">
                <div className="flex gap-4">
                  <Users className="w-4 h-4" />
                  <span className="font-bold text-xs">people</span>
                </div>
                <div className="flex gap-3 items-center">
                  <button
                    className="bg-brand text-white px-2 rounded-lg"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                  >
                    -
                  </button>
                  <span className="text-sm">{guests}</span>
                  <button
                    className="bg-brand text-white rounded-lg px-2 "
                    onClick={() => setGuests(Math.min(10, guests + 1))}
                  >
                    +
                  </button>
                </div>
              </div>
            </button>
          </div>

          <div className="flex gap-6 justify-between">
            <button
              className="bg-brand text-white px-3 py-2 text-sm rounded-lg shadow-md hover:bg-brand/90 transition-all duration-300"
              onClick={handleBookNow}
            >
              Book Now
            </button>

            <button
              className="bg-gray-800 text-white text-sm px-3 py-2 rounded-lg shadow-md hover:bg-gray-700 transition-all duration-300"
              onClick={handleAddToWishlist}
            >
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DateReservation;
