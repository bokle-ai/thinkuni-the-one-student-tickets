import PropTypes from "prop-types";
import { useState } from "react";

function FoodOffers({ data, setData, handleTabChange }) {
  const [tempData, setTempData] = useState(data);

  const handleVariantChange = (index, field, value) => {
    const updatedOfferDetails = tempData.offerDetails.map((variant, i) =>
      i === index ? { ...variant, [field]: value } : variant
    );
    setTempData({ ...tempData, offerDetails: updatedOfferDetails });
  };

  const handleGeneralOfferChange = (index, field, value) => {
    const updatedGeneralOffer = tempData.generalOffer.map((variant, i) =>
      i === index ? { ...variant, [field]: value } : variant
    );
    setTempData({ ...tempData, generalOffer: updatedGeneralOffer });
  };

  const handleSubmit = () => {
    setData({
      ...data,
      offerDetails: tempData.offerDetails,
      generalOffer: tempData.generalOffer,
    });

    handleTabChange("images"); // Change to the next tab
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      {/* Offer Details Student Profiles */}
      <div className="w-full flex flex-col gap-4 mt-12">
        <h4 className="text-xl font-semibold text-[#333333]">
          Offer Details Student Profiles
        </h4>

        <table className="table-auto w-full">
          <thead>
            <tr>
              <th className="px-4 py-2">Days</th>
              <th className="px-4 py-2">Offer Applicable</th>
              <th className="px-4 py-2">Available Bookings</th>
            </tr>
          </thead>
          <tbody>
            {tempData.offerDetails.map((variant, index) => (
              <tr key={index}>
                <td className="border px-4 py-2">{variant.days}</td>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={variant.offerApplicable}
                    onChange={(e) =>
                      handleVariantChange(
                        index,
                        "offerApplicable",
                        e.target.value
                      )
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={variant.availableBookings}
                    onChange={(e) =>
                      handleVariantChange(
                        index,
                        "availableBookings",
                        e.target.value
                      )
                    }
                    className="form-control"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Offer Details General Profiles */}
      <div className="w-full flex flex-col gap-4 mt-12">
        <h4 className="text-xl font-semibold text-[#333333]">
          Offer Details General Profiles
        </h4>

        <table className="table-auto w-full">
          <thead>
            <tr>
              <th className="px-4 py-2">Days</th>
              <th className="px-4 py-2">Offer Applicable</th>
              <th className="px-4 py-2">Available Bookings</th>
            </tr>
          </thead>
          <tbody>
            {tempData.generalOffer.map((variant, index) => (
              <tr key={index}>
                <td className="border px-4 py-2">{variant.days}</td>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={variant.offerApplicable}
                    onChange={(e) =>
                      handleGeneralOfferChange(
                        index,
                        "offerApplicable",
                        e.target.value
                      )
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={variant.availableBookings}
                    onChange={(e) =>
                      handleGeneralOfferChange(
                        index,
                        "availableBookings",
                        e.target.value
                      )
                    }
                    className="form-control"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save And Continue
        </button>
      </div>
    </div>
  );
}

FoodOffers.propTypes = {
  data: PropTypes.shape({
    offerDetails: PropTypes.arrayOf(
      PropTypes.shape({
        days: PropTypes.string.isRequired,
        offerApplicable: PropTypes.string.isRequired,
        availableBookings: PropTypes.string.isRequired,
      })
    ).isRequired,
    generalOffer: PropTypes.arrayOf(
      PropTypes.shape({
        days: PropTypes.string.isRequired,
        offerApplicable: PropTypes.string.isRequired,
        availableBookings: PropTypes.string.isRequired,
      })
    ).isRequired,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default FoodOffers;
