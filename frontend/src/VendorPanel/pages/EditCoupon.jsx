import Header from "../components/Header";
import SideBar from "../components/SideBar";
import Container from "../components/Container";
import { useState } from "react";

function EditCoupon() {
  const [description, setDescription] = useState([""]);

  const handleDescriptionChange = (index, value) => {
    const updatedPoints = description.map((point, i) =>
      i === index ? value : point
    );
    setDescription(updatedPoints);
  };

  const addDescriptionPoints = () => {
    setDescription([...description, ""]);
  };

  const [howToUse, setHowToUse] = useState([""]);

  const handleHowToUseChange = (index, value) => {
    const updatedPoints = howToUse.map((point, i) =>
      i === index ? value : point
    );
    setHowToUse(updatedPoints);
  };

  const addHowToUsePoints = () => {
    setHowToUse([...howToUse, ""]);
  };

  const [validDateEnable, setValidDateEnable] = useState(true);

  function handleValidDateChange(isEnable) {
    setValidDateEnable(isEnable);
  }

  return (
    <div className="flex">
      <SideBar />
      <div className="bg-gray-100 w-full min-h-screen">
        <Header />
        <Container>
          <div className="flex justify-start items-center">
            <h2 className="text-2xl font-semibold mb-4">Edit Coupon</h2>
          </div>
          <div className="p-4 rounded bg-white shadow-lg border border-gray-200 mt-12 flex gap-6">
            <div
              id="support-form"
              className="w-full py-8 px-16 flex flex-col gap-6"
            >
              <div className="form-group">
                <input
                  type="text"
                  id="couponCode"
                  placeholder="Coupon Code"
                  className="form-control"
                />
              </div>
              <div className="form-group">
                <input
                  type="number"
                  id="discount"
                  placeholder="Discount"
                  className="form-control"
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  id="subjectLine"
                  placeholder="Subject Line"
                  className="form-control"
                />
              </div>

              <div className="w-full flex flex-col gap-4 mt-12">
                <label htmlFor="description" className="form-label">
                  Description
                </label>
                {description.map((point, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-lg">•</span>
                    <input
                      type="text"
                      value={point}
                      onChange={(e) =>
                        handleDescriptionChange(index, e.target.value)
                      }
                      className="form-control"
                    />
                  </div>
                ))}
                <button
                  className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
                  onClick={addDescriptionPoints}
                >
                  Add Bullet Point
                </button>
              </div>

              <div className="w-full flex flex-col gap-4 mt-12">
                <label htmlFor="howToUse" className="form-label">
                  How To Use
                </label>
                {howToUse.map((point, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-lg">•</span>
                    <input
                      type="text"
                      value={point}
                      onChange={(e) =>
                        handleHowToUseChange(index, e.target.value)
                      }
                      className="form-control"
                    />
                  </div>
                ))}
                <button
                  className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
                  onClick={addHowToUsePoints}
                >
                  Add Bullet Point
                </button>
              </div>

              <div className="form-group">
                <input
                  type="number"
                  id="maxUsage"
                  placeholder="Max Usage"
                  className="form-control"
                />
              </div>
              <div className="form-group">
                <input
                  type="number"
                  id="issuedCount"
                  placeholder="Issued Count"
                  className="form-control"
                  disabled
                />
              </div>
              <div className="form-group">
                <input
                  type="number"
                  id="usedCount"
                  placeholder="Used Count"
                  className="form-control"
                  disabled
                />
              </div>

              <div className="form-group mt-12">
                <p className="form-label w-1/2">Coupon Validity</p>
                <div className="flex items-center gap-2 w-full">
                  <input
                    type="checkbox"
                    id="oneYear"
                    className="form-checkbox"
                    onChange={(e) => handleValidDateChange(!e.target.checked)}
                  />
                  <label htmlFor="oneYear" className="form-label">
                    One Year
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="couponValidFrom" className="form-label w-1/2">
                  Coupon Valid From
                </label>
                <input
                  type="date"
                  id="couponValidFrom"
                  placeholder="Coupon Valid From"
                  className="form-control w-1/2"
                  disabled={!validDateEnable}
                />
              </div>
              <div className="form-group">
                <label htmlFor="couponValidTo" className="form-label w-1/2">
                  Coupon Valid To
                </label>
                <input
                  type="date"
                  id="couponValidTo"
                  placeholder="Coupon Valid To"
                  className="form-control w-1/2"
                  disabled={!validDateEnable}
                />
              </div>

              <div className="flex justify-center gap-12 mt-12">
                <button className="primary-button">Draft</button>
                <button className="primary-button">Issue</button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default EditCoupon;
