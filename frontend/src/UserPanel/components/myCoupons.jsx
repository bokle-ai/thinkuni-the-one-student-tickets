import { useState } from "react";
import { RiCoupon3Line } from "react-icons/ri";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";

function MyCoupons({ coupons = defaultCoupons }) {
  const [revealedCoupons, setRevealedCoupons] = useState({});
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [open, setOpen] = useState(false);

  const handleOpen = (coupon) => {
    setSelectedCoupon(coupon);
    setOpen(true);
  };
  
  const handleClose = () => setOpen(false);
  
  const handleReveal = (couponId) => {
    setRevealedCoupons(prev => ({
      ...prev,
      [couponId]: true
    }));
  };



  return (
    <div className="space-y-4 md:px-12">
        <h1 className="text-2xl font-bold text-gray-800 text-center md:hidden">My Coupons</h1>
      {coupons.map((coupon) => (
        <div key={coupon.id} className="hover:bg-yellow-100 border rounded-lg shadow-md p-6">
          {/* Top Section */}
          <div className="flex flex-row items-center gap-10">
            <div>
              <RiCoupon3Line className="ml-2 text-orange-500 text-4xl" />
            </div>
            <div>
              <p className="font-bold text-gray-800">{coupon.discount}</p>
              <p className="md:text-sm text-xs text-gray-500">
                {coupon.shortDescription}
                <span
                  className="text-black font-semibold cursor-pointer ml-1"
                  onClick={() => handleOpen(coupon)}
                >
                  see details
                </span>
              </p>
            </div>
          </div>

          {/* Coupon Code Section */}
          <div className="border border-dashed border-orange-400 bg-white p-3 mt-3 rounded-lg flex justify-between items-center">
            <div className="relative w-full h-10 mx-auto">
              <div className={`absolute inset-0 rounded-md font-bold text-gray-700 flex items-center justify-center`}>
                {revealedCoupons[coupon.id] ? (
                  <span>{coupon.code}</span>
                ) : (
                  <div
                    className="absolute inset-0 bg-orange-400 text-white flex items-center justify-center cursor-pointer"
                    onClick={() => handleReveal(coupon.id)}
                  >
                    Scratch Me
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Info Modal */}
      {selectedCoupon && (
        <Dialog open={open} onClose={handleClose}>
          <div className="flex justify-center mt-2"></div>  
          <DialogTitle className="text-center font-bold !font-[anton] text-[#fd9800]">Coupon Details</DialogTitle>
          <hr></hr>
          <DialogContent>
            <div className="flex justify-center gap-2 mb-3">
              <div>
                <RiCoupon3Line className="text-orange-500 text-2xl" />
              </div>
              <div>
                <p className="font-bold text-gray-800">{selectedCoupon.discount}</p>
              </div>
            </div>
            <hr></hr>

            <div className="gap-4 mb-3">
              <div>
                <h2 className="text-sm font-semibold text-black-500 mb-1 mt-2">Description</h2>
                <ul className="list-disc text-xs text-gray-500 mb-1 ml-4">
                  {selectedCoupon.description.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <hr></hr>

            <div className="gap-4 mb-3">
              <div>
                <h2 className="text-sm font-semibold text-black-500 mb-1 mt-2">How to use</h2>
                <ul className="list-disc text-xs text-gray-500 mb-1 ml-4">
                  {selectedCoupon.howToUse.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} color="primary">
              Close
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </div>
  );
}

const defaultCoupons = [
  {
    id: 1,
    discount: "Flat 10% off",
    code: "LAKMESKN10",
    shortDescription: "On specific Lakme Skin orders",
    description: [
      "Valid on orders of Rs. 5000 or more",
      "Applicable on specific Lakme Skin products",
      "Valid till 31st December 2025"
    ],
    howToUse: [
      "Add eligible products to cart",
      "Enter coupon code at checkout",
      "Discount will be applied automatically"
    ]
  },
  {
    id: 2,
    discount: "Flat 20% off",
    code: "BEAUTY20",
    shortDescription: "On all beauty products",
    description: [
      "Valid on orders of Rs. 3000 or more",
      "Applicable on all beauty products",
      "Valid till 30th April 2025"
    ],
    howToUse: [
      "Add products to cart",
      "Enter coupon code at checkout",
      "Maximum discount of Rs. 1000"
    ]
  },
  {
    id: 3,
    discount: "Buy 1 Get 1 Free",
    code: "B1G1FREE",
    shortDescription: "On selected makeup items",
    description: [
      "Valid on selected makeup items only",
      "Lower priced item will be free",
      "Valid till 15th May 2025"
    ],
    howToUse: [
      "Add two eligible products to cart",
      "Enter coupon code at checkout",
      "Discount equals price of cheaper item"
    ]
  }
];


export default MyCoupons;




