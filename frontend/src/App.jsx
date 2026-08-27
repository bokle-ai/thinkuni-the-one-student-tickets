import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

// Vendor Side
import VendorRegistration from "./VendorPanel/pages/VendorRegistration";
import VendorDashboard from "./VendorPanel/pages/VendorDashboard";
import AddFashion from "./VendorPanel/pages/add-pages/AddFashion";
import AddFood from "./VendorPanel/pages/add-pages/AddFood";
import AddEntertainment from "./VendorPanel/pages/add-pages/AddEntertainment";
import AddEducation from "./VendorPanel/pages/add-pages/AddEducation";
import AddCounselling from "./VendorPanel/pages/add-pages/AddCounselling";
import AddCareers from "./VendorPanel/pages/add-pages/AddCareers";
import AddStaysPg from "./VendorPanel/pages/add-pages/AddStaysPg";
import AddTours from "./VendorPanel/pages/add-pages/AddTours";
import AddResort from "./VendorPanel/pages/add-pages/AddResort";
import AddTurf from "./VendorPanel/pages/add-pages/AddTurf";
import Transactions from "./VendorPanel/pages/Transactions";
import MyOrders from "./VendorPanel/pages/MyOrders";
import OrderDetails from "./VendorPanel/pages/OrderDetails";
import ProductList from "./VendorPanel/pages/ProductList";
import VendorProfile from "./VendorPanel/pages/VendorProfile";
import VendorSupportPage from "./VendorPanel/pages/VendorSupportPage";
import EditCareers from "./VendorPanel/pages/edit-pages/EditCareers";
import EditEducation from "./VendorPanel/pages/edit-pages/EditEducation";
import EditEntertainment from "./VendorPanel/pages/edit-pages/EditEntertainment";
import EditFashion from "./VendorPanel/pages/edit-pages/EditFashion";
import EditFood from "./VendorPanel/pages/edit-pages/EditFood";
import EditStaysPg from "./VendorPanel/pages/edit-pages/EditStaysPg";
import EditTours from "./VendorPanel/pages/edit-pages/EditTours";
import EditResort from "./VendorPanel/pages/edit-pages/EditResort";
import EditCounselling from "./VendorPanel/pages/edit-pages/EditCounselling";
import EditTurf from "./VendorPanel/pages/edit-pages/EditTurf";
import AdvancedControls from "./VendorPanel/pages/AdvancedControls";
import AddCoupon from "./VendorPanel/pages/AddCoupon";
import EditCoupon from "./VendorPanel/pages/EditCoupon";
import CouponList from "./VendorPanel/pages/CouponList";
import EntertainmentProductPreview from "./VendorPanel/pages/preview-pages/EntertainmentProductPreview";
import VendorTermsAndConditions from "./VendorPanel/pages/vendorTermsandConditions";
import VendorPerks from "./VendorPanel/pages/VendorPerks";


// UserSide
import HomePage from "./UserPanel/pages/HomePage";
import SignIn from "./UserPanel/pages/SignIn";
import SignUp from "./UserPanel/pages/Signup";
import FoodLandingPage from "./UserPanel/pages/FoodLandingPage";
import EducationLandingPage from "./UserPanel/pages/EducationLandingPage";
import FashionLandingPage from "./UserPanel/pages/FashionLandingPage";
import EntertainmentLandingPage from "./UserPanel/pages/EntertainmentLandingPage";
import StaysLandingPage from "./UserPanel/pages/StaysLandingPage";
import CareersLandingPage from "./UserPanel/pages/CareersLandingPage";
import EntertainmentProductDetails from "./UserPanel/pages/ProductDetails/EntertainmentProductDetails";
import MyAccount from "./UserPanel/pages/myAccount";
import Address from "./UserPanel/pages/address";
import Coupons from "./UserPanel/pages/coupons";
import Logout from "./UserPanel/pages/logout";
import Orders from "./UserPanel/pages/orders";
import Support from "./UserPanel/pages/support";
import UserOrderDetails from "./UserPanel/pages/orderDetails";
import Wishlist from "./UserPanel/pages/wishlist";
import Cart from "./UserPanel/pages/ShoppingCart";
import CheckoutPage from "./UserPanel/pages/ShoppingCheckout";
import FoodProductDetails from "./UserPanel/pages/ProductDetails/FoodProductDetails";
import BuyTicket from "./UserPanel/components/entertainment/BuyTicket";
import Error from "./UserPanel/pages/Error";
import OrderCancel from "./UserPanel/pages/OrderCancel";
import OrderSucess from "./UserPanel/pages/OrderSucess";
import AddAddress from "./UserPanel/pages/addAddress";
import EditAddress from "./UserPanel/pages/editAddress";
import TermsAndConditions from "./UserPanel/pages/TermsAndConditions";
import CareerDetails from "./UserPanel/pages/ProductDetails/CareerDetails";
import EducationDetails from "./UserPanel/pages/ProductDetails/EducationDetails";
import CounsellingDetails from "./UserPanel/pages/ProductDetails/CounsellingDetails";
import StayPgDetails from "./UserPanel/pages/ProductDetails/StayPgDetails";
import StayToursDetails from "./UserPanel/pages/ProductDetails/StayToursDetails";
import StayResortDetails from "./UserPanel/pages/ProductDetails/StayResortDetails";
import StayTurfDetails from "./UserPanel/pages/ProductDetails/StayTurfDetails";
import FashionProductDetails from "./UserPanel/pages/ProductDetails/FashionProductDetails";
import VerificationPage from "./UserPanel/pages/VerificationPage";
import AboutUs from "./UserPanel/pages/aboutus";
import ContactUs from "./UserPanel/pages/contactus";
import TheOneStudentTickets from "./UserPanel/pages/TheOneStudentTickets";
import ChangePassword from "./UserPanel/pages/changePassword";
import UserSearchPage from "./UserPanel/pages/search/userSearch";
import UserSearchFood from "./UserPanel/pages//search/userSearchFood";
import UserSearchFashion from "./UserPanel/pages/search/userSearchFashion";
import UserSearchEducation from "./UserPanel/pages/search/userSearchEducation";
import UserSearchCareer from "./UserPanel/pages/search/userSearchCareer";
import UserSearchStay from "./UserPanel/pages/search/userSearchStays";


// AdminSide
import SuperAdminDashboard from "./AdminPanel/pages/Dashboard";
import ListUser from "./AdminPanel/pages/ListUser";
import ListVendor from "./AdminPanel/pages/ListVendor";
import AddUser from "./AdminPanel/pages/AddUser";
import AddVendor from "./AdminPanel/pages/AddVendor";
import EditUser from "./AdminPanel/pages/EditUser";
import EditVendor from "./AdminPanel/pages/EditVendor";
import ListEventProducts from "./AdminPanel/pages/ListEventProducts";
import EditEventProduct from "./AdminPanel/pages/EditEventProducts";
import Settings from "./AdminPanel/pages/Settings";
import AddUserSupport from "./AdminPanel/pages/AddUserSupport";
import EditUserSupport from "./AdminPanel/pages/EditUserSupport";
import ListUserSupport from "./AdminPanel/pages/ListUserSupport";
import ListVendorLeads from "./AdminPanel/pages/ListVendorLeads";
import ViewVendorLeads from "./AdminPanel/pages/ViewVendorLeads";
import ListCareerProducts from "./AdminPanel/pages/ListCareerProducts";
import EditCareerProduct from "./AdminPanel/pages/EditCareerProducts";
import ListStaysProducts from "./AdminPanel/pages/ListStaysProducts";
import EditStaysProducts from "./AdminPanel/pages/EditStaysProducts";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin Side  */}
        <Route path="/admin" element={<SuperAdminDashboard />} />
        <Route path="/admin/users" element={<ListUser />} />
        <Route path="/admin/add-user" element={<AddUser />} />
        <Route path="/admin/edit-user/:id" element={<EditUser />} />
        <Route path="/admin/add-vendor" element={<AddVendor />} />
        <Route path="/admin/edit-vendor/:id" element={<EditVendor />} />
        <Route path="/admin/vendors" element={<ListVendor />} />
        <Route path="/admin/event-products" element={<ListEventProducts />} />
        <Route path="/admin/event-product/:id" element={<EditEventProduct />} />
        <Route path="/admin/settings" element={<Settings />} />
        <Route path="/admin/add-usersupport" element={<AddUserSupport />} />
        <Route path="/admin/edit-usersupport/:id" element={<EditUserSupport />} />
        <Route path="/admin/usersupport" element={<ListUserSupport />} />
        <Route path="/admin/vendor-leads" element={<ListVendorLeads />} />
        <Route path="/admin/view-vendorlead/:id" element={<ViewVendorLeads />} />
        <Route path="/admin/career-products" element={<ListCareerProducts />} />
        <Route path="/admin/career-product/:id" element={<EditCareerProduct />} />
        <Route path="/admin/stay-products" element={<ListStaysProducts />} />
        <Route path="/admin/stay-product/:id" element={<EditStaysProducts />} />
        
         
         

        {/* User Side */}
        <Route path="/" element={<HomePage />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/user/reset-password" element={<ChangePassword />} />
        <Route path="/login" element={<VerificationPage />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/fashion" element={<FashionLandingPage />} />
        <Route path="/food" element={<FoodLandingPage />} />
        <Route path="/education" element={<EducationLandingPage />} />
        <Route path="/entertainment" element={<EntertainmentLandingPage />} />
        <Route
          path="/entertainment/:eventId"
          element={<EntertainmentProductDetails />}
        />
        <Route path="/food/:id" element={<FoodProductDetails />} />
        <Route path="/fashion/:id" element={<FashionProductDetails />} />
        <Route path="/stays" element={<StaysLandingPage />} />
        <Route path="/careers" element={<CareersLandingPage />} />
        <Route path="/my-account" element={<MyAccount />} />
        <Route path="/address" element={<Address />} />
        <Route path="/add-address" element={<AddAddress />} />
        <Route path="/edit-address/:id" element={<EditAddress />} />
        <Route path="/coupons" element={<Coupons />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/my-orders" element={<Orders />} />
        <Route path="/order-details/:id" element={<UserOrderDetails />} />
        <Route path="/support" element={<Support />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/entertainment/buy-ticket/:eventId" element={<BuyTicket />} />
        <Route path="/error" element={<Error />} />
        <Route path="/order-cancel" element={<OrderCancel />} />
        <Route path="/order-success" element={<OrderSucess />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/careers/:id" element={<CareerDetails />} />
        <Route path="/education/:id" element={<EducationDetails />} />
        <Route path="/counselling/:id" element={<CounsellingDetails />} />
        <Route path="/stays/:id" element={<StayPgDetails />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/the-one-student-tickets" element={<TheOneStudentTickets />} />
        <Route path="*" element={<Navigate to="/error" />} />
        <Route path="/search" element={<UserSearchPage/>}/>
        <Route path="/search/food" element={<UserSearchFood/>}></Route>
        <Route path="/search/fashion" element={<UserSearchFashion/>}></Route>
        <Route path="/search/education" element={<UserSearchEducation/>}></Route>
        <Route path="/search/career" element={<UserSearchCareer/>}></Route>
        <Route path="/search/stays" element={<UserSearchStay/>}></Route>

        {/* Vendor Side */}
        <Route path="/dashboard" element={<VendorDashboard />} />
        <Route path="vendor/register" element={<VendorRegistration />} />
        <Route path="vendor/products" element={<ProductList />} />
        <Route path="vendor/advanced-controls" element={<AdvancedControls />} />
        <Route path="vendor/add-coupon" element={<AddCoupon />} />
        <Route path="vendor/edit-coupon" element={<EditCoupon />} />
        <Route path="vendor/coupons-list" element={<CouponList />} />
        <Route path="vendor/terms-and-conditions" element={<VendorTermsAndConditions />} />
        <Route path="vendor/perks" element={<VendorPerks />} />

        {/* Add Products */}
        <Route path="vendor/add-fashion" element={<AddFashion />} />
        <Route path="vendor/add-food" element={<AddFood />} />
        <Route path="vendor/add-entertainment" element={<AddEntertainment />} />
        <Route path="vendor/add-education" element={<AddEducation />} />
        <Route path="vendor/add-entertainment" element={<AddEntertainment />} />
        <Route path="vendor/add-careers" element={<AddCareers />} />
        <Route path="vendor/add-stays-pg" element={<AddStaysPg />} />
        <Route path="vendor/add-tours" element={<AddTours />} />
        <Route path="vendor/add-resort" element={<AddResort />} />
        <Route path="vendor/add-counselling" element={<AddCounselling />} />
        <Route path="vendor/add-turf" element={<AddTurf />} />

        {/* Edit Products */}
        <Route path="vendor/edit-fashion" element={<EditFashion />} />
        <Route path="vendor/edit-food" element={<EditFood />} />
        <Route
          path="vendor/edit-entertainment/:eventId"
          element={<EditEntertainment />}
        />
        <Route path="vendor/edit-education" element={<EditEducation />} />
        <Route path="vendor/edit-careers" element={<EditCareers />} />
        <Route path="vendor/edit-stays" element={<EditStaysPg />} />
        <Route path="vendor/edit-tours" element={<EditTours />} />
        <Route path="vendor/edit-resort" element={<EditResort />} />
        <Route path="vendor/edit-counselling" element={<EditCounselling />} />
        <Route path="vendor/edit-turf" element={<EditTurf />} />

        <Route path="vendor/transactions" element={<Transactions />} />
        <Route path="vendor/my-orders" element={<MyOrders />} />
        <Route path="vendor/order-details" element={<OrderDetails />} />
        <Route path="vendor/profile" element={<VendorProfile />} />
        <Route path="vendor/support" element={<VendorSupportPage />} />

        {/* Preview Products */}
        <Route path="preview/entertainment/:eventId" element={<EntertainmentProductPreview />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
