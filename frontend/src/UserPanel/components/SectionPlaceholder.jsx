import React, { useState, useEffect } from "react";

const SectionPlaceholder = ({
  imageUrl,
  link,
  bannerWidth = "max-w-6xl",
  overlayText = "",
  endTime, // Can be a specific end date/time or duration in seconds
}) => {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateEndTime = () => {
      let targetTime;

      if (typeof endTime === "number") {
        targetTime = Date.now() + endTime * 1000;
      } else {
        targetTime = new Date(endTime).getTime();
      }

      const updateCountdown = () => {
        const now = Date.now();
        const difference = targetTime - now;

        if (difference <= 0) {
          setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
          return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
          (difference % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeRemaining({ days, hours, minutes, seconds });
      };

      updateCountdown();
      const timerId = setInterval(updateCountdown, 1000);

      return () => clearInterval(timerId);
    };

    if (endTime) {
      return calculateEndTime();
    }
  }, [endTime]);

  const renderTimer = () => {
    const { days, hours, minutes, seconds } = timeRemaining;

    if (endTime) {
      return (
        <div className="flex justify-center space-x-2 sm:space-x-4">
          {days > 0 && (
            <div className="text-center">
              <div className="text-lg sm:text-2xl font-bold">{days}</div>
              <div className="text-xs sm:text-sm">Days</div>
            </div>
          )}
          <div className="text-center">
            <div className="text-lg sm:text-2xl font-bold">
              {hours.toString().padStart(2, "0")}
            </div>
            <div className="text-xs sm:text-sm">Hours</div>
          </div>
          <div className="text-center">
            <div className="text-lg sm:text-2xl font-bold">
              {minutes.toString().padStart(2, "0")}
            </div>
            <div className="text-xs sm:text-sm">Minutes</div>
          </div>
          <div className="text-center">
            <div className="text-lg sm:text-2xl font-bold">
              {seconds.toString().padStart(2, "0")}
            </div>
            <div className="text-xs sm:text-sm">Seconds</div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`${bannerWidth} sectionSpacing mx-auto p-4 relative`}>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative"
      >
        <img
          src={imageUrl}
          alt="Sponsor"
          className="w-full h-auto max-h-[350px] sm:max-h-[300px] md:max-h-[350px] rounded-2xl shadow-lg hover:opacity-90 transition duration-300 object-cover"
        />

        {(overlayText || endTime) && (
          <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 flex flex-col justify-center items-center text-white p-4 rounded-lg">
            {overlayText && (
              <div className="text-center text-xl sm:text-2xl md:text-3xl font-bold mb-4">
                {overlayText}
              </div>
            )}
            {renderTimer()}
          </div>
        )}
      </a>
    </div>
  );
};

export default SectionPlaceholder;
