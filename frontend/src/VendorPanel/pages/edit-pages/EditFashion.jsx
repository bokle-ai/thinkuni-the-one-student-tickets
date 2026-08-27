import Header from "../../components/Header";
import SideBar from "../../components/SideBar";
import Container from "../../components/Container";
import { useState } from "react";

function EditFashion() {
  const [actualPrice, setActualPrice] = useState("");
  const [studentPrice, setStudentPrice] = useState("");
  const [nonStudentOffer, setNonStudentOffer] = useState("");

  const handlePriceChange = (e) => {
    const price = parseFloat(e.target.value) || 0;
    setActualPrice(price);
    setStudentPrice((price * 0.9).toFixed(2));
  };

  const handleNonStudentOfferChange = (e) => {
    const offerPrice = parseFloat(e.target.value) || 0;
    setNonStudentOffer(offerPrice);
    if (offerPrice > studentPrice) {
      setStudentPrice(offerPrice.toFixed(2));
    } else {
      setStudentPrice((actualPrice * 0.9).toFixed(2));
    }
  };

  return (
    <div className="flex">
      <SideBar />
      <div className="bg-gray-100 w-full min-h-screen">
        <Header />
        <Container>
          <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">
              Edit Fashion Product
            </h2>

            <form className="space-y-4">
              {/* Product Name */}
              <div>
                <label className="block text-gray-700">Product Name</label>
                <input
                  type="text"
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="Enter product name"
                />
              </div>

              {/* Product ID */}
              <div>
                <label className="block text-gray-700">
                  Product ID (Vendor)
                </label>
                <input
                  type="text"
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="Enter product ID"
                />
              </div>

              {/* Stock Quantity */}
              <div>
                <label className="block text-gray-700">Stock Quantity</label>
                <input
                  type="number"
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="Enter stock quantity"
                />
              </div>

              {/* Product Tag */}
              <div>
                <label className="block text-gray-700">Product Tags</label>
                <input
                  type="text"
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="e.g., hoodie, oversized, pant"
                />
              </div>

              {/* Available Sizes */}
              <div>
                <label className="block text-gray-700">Available Sizes</label>
                <input
                  type="text"
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="e.g., S, M, L, XL"
                />
              </div>

              {/* Available Colors */}
              <div>
                <label className="block text-gray-700">Available Colors</label>
                <input
                  type="text"
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="e.g., Red, Blue, Black"
                />
              </div>

              {/* Size Chart Image */}
              <div>
                <label className="block text-gray-700">Size Chart Image</label>
                <input
                  type="file"
                  className="w-full border rounded-lg p-2 mt-1"
                />
              </div>

              {/* Product Description */}
              <div>
                <label className="block text-gray-700">
                  Product Description
                </label>
                <textarea
                  className="w-full border rounded-lg p-2 mt-1"
                  rows="4"
                  placeholder="Write a detailed description..."
                ></textarea>
              </div>

              {/* Featured Image */}
              <div>
                <label className="block text-gray-700">Featured Image</label>
                <input
                  type="file"
                  className="w-full border rounded-lg p-2 mt-1"
                />
              </div>

              {/* Product Images */}
              <div>
                <label className="block text-gray-700">Product Images</label>
                <input
                  type="file"
                  className="w-full border rounded-lg p-2 mt-1"
                  multiple
                />
              </div>

              {/* Terms and Conditions */}
              <div>
                <label className="block text-gray-700">
                  Terms and Conditions
                </label>
                <textarea
                  className="w-full border rounded-lg p-2 mt-1"
                  rows="3"
                  placeholder="Enter terms and conditions..."
                ></textarea>
              </div>

              {/* FAQs */}
              <div>
                <label className="block text-gray-700">FAQs</label>
                <textarea
                  className="w-full border rounded-lg p-2 mt-1"
                  rows="3"
                  placeholder="Enter FAQs..."
                ></textarea>
              </div>

              {/* About Vendor */}
              <div>
                <label className="block text-gray-700">About the Vendor</label>
                <textarea
                  className="w-full border rounded-lg p-2 mt-1"
                  rows="3"
                  placeholder="Enter vendor details..."
                ></textarea>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-gray-700">Rating (1-5)</label>
                <input
                  type="number"
                  className="w-full border rounded-lg p-2 mt-1"
                  min="1"
                  max="5"
                  step="0.1"
                  placeholder="Enter rating"
                />
              </div>

              {/* Price Section */}
              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold">
                  Pricing (Inclusive of GST)
                </h3>

                {/* Actual Price */}
                <div>
                  <label className="block text-gray-700">Actual Price</label>
                  <input
                    type="number"
                    className="w-full border rounded-lg p-2 mt-1"
                    placeholder="Enter actual price"
                    value={actualPrice}
                    onChange={handlePriceChange}
                  />
                </div>

                {/* Student Offer Price */}
                <div>
                  <label className="block text-gray-700">
                    Student Offer Price (10% off)
                  </label>
                  <input
                    type="number"
                    className="w-full border rounded-lg p-2 mt-1 bg-gray-200"
                    value={studentPrice}
                    readOnly
                  />
                </div>

                {/* Non-Student Offer */}
                <div>
                  <label className="block text-gray-700">
                    Non-Student Offer (If any)
                  </label>
                  <input
                    type="number"
                    className="w-full border rounded-lg p-2 mt-1"
                    placeholder="Enter non-student offer price"
                    value={nonStudentOffer}
                    onChange={handleNonStudentOfferChange}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                  Edit Product
                </button>
              </div>
            </form>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default EditFashion;
