import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function ResortPrice({ data, setData, handleTabChange }) {
  const [localData, setLocalData] = useState({
    availableDays: data.availableDays || [],
    priceWeekdays: data.priceWeekdays || 0,
    priceWeekends: data.priceWeekends || 0,
    studentOffer: data.studentOffer || 10,
    generalOffer: data.generalOffer || 0,
    studentWeekdays: data.studentWeekdays || 0,
    studentWeekends: data.studentWeekends || 0,
    generalWeekdays: data.generalWeekdays || 0,
    generalWeekends: data.generalWeekends || 0,
  });

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [availableDates, setAvailableDates] = useState(new Set());

  const handleMonthChange = (e) => {
    setSelectedMonth(parseInt(e.target.value));
    setAvailableDates(new Set()); // Reset available dates on month change
  };

  const handleDateClick = (date) => {
    const newDates = new Set(availableDates);
    const dateStr = date.toDateString();

    if (newDates.has(dateStr)) {
      newDates.delete(dateStr); // Deselect date
    } else {
      newDates.add(dateStr); // Mark date as available
    }

    setAvailableDates(newDates);
  };

  const handleSaveAvailability = () => {
    setLocalData((prev) => ({
      ...prev,
      availableDays: [...availableDates],
    }));
    alert(`Saved available dates: ${[...availableDates].join(", ")}`);
  };

  const handleSubmit = () => {
    setData((prev) => ({
      ...prev,
      ...localData,
    }));
    handleTabChange("additional"); // Change to the next tab
  };

  useEffect(() => {
    const calculatePrices = () => {
      const studentWeekdaysPrice =
        localData.priceWeekdays -
        (localData.priceWeekdays * localData.studentOffer) / 100;
      const studentWeekendsPrice =
        localData.priceWeekends -
        (localData.priceWeekends * localData.studentOffer) / 100;
      const generalWeekdaysPrice =
        localData.priceWeekdays -
        (localData.priceWeekdays * localData.generalOffer) / 100;
      const generalWeekendsPrice =
        localData.priceWeekends -
        (localData.priceWeekends * localData.generalOffer) / 100;

      setLocalData((prev) => ({
        ...prev,
        studentWeekdays: studentWeekdaysPrice,
        studentWeekends: studentWeekendsPrice,
        generalWeekdays: generalWeekdaysPrice,
        generalWeekends: generalWeekendsPrice,
      }));
    };

    calculatePrices();
  }, [
    localData.priceWeekdays,
    localData.priceWeekends,
    localData.studentOffer,
    localData.generalOffer,
  ]);

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      <div className="w-full flex flex-col items-start gap-4">
        <label htmlFor="availability" className="form-label">
          Rooms Available
        </label>

        <select
          id="availability"
          className="form-select"
          value={selectedMonth}
          onChange={handleMonthChange}
        >
          {[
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
          ].map((month, index) => (
            <option key={month} value={index}>
              {month}
            </option>
          ))}
        </select>
      </div>

      {/* Calendar - Always Visible */}
      <div className="mx-auto">
        <Calendar
          onClickDay={handleDateClick}
          value={new Date(new Date().getFullYear(), selectedMonth, 1)}
          tileClassName={({ date }) =>
            availableDates.has(date.toDateString())
              ? "!bg-green-500 text-white"
              : ""
          }
        />
        <button
          onClick={handleSaveAvailability}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
        >
          Save Availability
        </button>
      </div>

      {/* Price */}
      <div className="mt-12 w-full flex flex-col gap-4">
        <div className="w-full flex items-center gap-4">
          <label htmlFor="priceWeekdays" className="form-label w-1/2">
            Actual Price WeekDays
          </label>
          <input
            type="number"
            id="priceWeekdays"
            className="form-control w-1/2"
            placeholder="Enter price for weekdays"
            value={localData.priceWeekdays}
            onChange={(e) =>
              setLocalData((prev) => ({
                ...prev,
                priceWeekdays: Number(e.target.value),
              }))
            }
          />
        </div>
        <div className="w-full flex items-center gap-4">
          <label htmlFor="priceWeekends" className="form-label w-1/2">
            Actual Price WeekEnds
          </label>
          <input
            type="number"
            id="priceWeekends"
            className="form-control w-1/2"
            placeholder="Enter price for weekends"
            value={localData.priceWeekends}
            onChange={(e) =>
              setLocalData((prev) => ({
                ...prev,
                priceWeekends: Number(e.target.value),
              }))
            }
          />
        </div>
        <div className="w-full flex items-center gap-4">
          <label htmlFor="studentOffer" className="form-label w-1/2">
            Student Offer (in %)
          </label>
          <input
            type="number"
            id="studentOffer"
            className="form-control w-1/2"
            placeholder="Enter student offer"
            value={localData.studentOffer}
            onChange={(e) =>
              setLocalData((prev) => ({
                ...prev,
                studentOffer: Number(e.target.value),
              }))
            }
          />
        </div>
        <div className="w-full flex items-center gap-4">
          <label htmlFor="generalOffer" className="form-label w-1/2">
            General Offer (in %)
          </label>
          <input
            type="number"
            id="generalOffer"
            className="form-control w-1/2"
            placeholder="Enter General offer"
            value={localData.generalOffer}
            onChange={(e) =>
              setLocalData((prev) => ({
                ...prev,
                generalOffer: Number(e.target.value),
              }))
            }
          />
        </div>

        <h4 className="mt-6">Calculated price for student profiles : </h4>
        <div className="w-full flex gap-4">
          <div className="w-full flex items-center gap-4">
            <label htmlFor="studentWeekdays" className="form-label w-1/2">
              WeekDays
            </label>
            <input
              type="number"
              id="studentWeekdays"
              className="form-control w-1/2"
              value={localData.studentWeekdays}
              readOnly
            />
          </div>
          <div className="w-full flex items-center gap-4">
            <label htmlFor="studentWeekends" className="form-label w-1/2">
              WeekEnds
            </label>
            <input
              type="number"
              id="studentWeekends"
              className="form-control w-1/2"
              value={localData.studentWeekends}
              readOnly
            />
          </div>
        </div>

        <h4 className="mt-6">Calculated price for general profiles : </h4>
        <div className="w-full flex gap-4">
          <div className="w-full flex items-center gap-4">
            <label htmlFor="generalWeekdays" className="form-label w-1/2">
              WeekDays
            </label>
            <input
              type="number"
              id="generalWeekdays"
              className="form-control w-1/2"
              value={localData.generalWeekdays}
              readOnly
            />
          </div>
          <div className="w-full flex items-center gap-4">
            <label htmlFor="generalWeekends" className="form-label w-1/2">
              WeekEnds
            </label>
            <input
              type="number"
              id="generalWeekends"
              className="form-control w-1/2"
              value={localData.generalWeekends}
              readOnly
            />
          </div>
        </div>
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save And Continue
        </button>
      </div>
    </div>
  );
}

ResortPrice.propTypes = {
  data: PropTypes.object.isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default ResortPrice;
