import { Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Subheading = ({
  title,
  icon: Icon = Clock, // Default icon
  websiteUrl = "#", // URL for navigation
  hideLinks = false, // New prop to hide links dynamically
  containerClass = "", // Additional container styles
  titleClass = "", // Additional title styles
  iconClass = "", // Additional icon styles
}) => {
  return (
    <div
      className={`flex  items-center font-[anton] justify-between mb-6 border-b border-gray-200 pb-4 ${containerClass}`}
    >
      <div className="flex items-center gap-2">
        <Icon className={`w-6 h-6 text-gray-600 ${iconClass}`} />
        {hideLinks ? (
          <h2 className={`text-2xl text-gray-800 ${titleClass}`}>{title}</h2>
        ) : (
          <Link
            to={websiteUrl}
            className={`text-2xl text-gray-800 hover:underline ${titleClass}`}
          >
            {title}
          </Link>
        )}
      </div>
      {!hideLinks && (
        <Link
          to={websiteUrl}
          className="text-sm text-brand hover:underline font-medium"
        >
          View All
        </Link>
      )}
    </div>
  );
};

export default Subheading;
