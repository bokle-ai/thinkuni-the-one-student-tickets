import React from "react";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import UserSidebar from "../shared/userSidebar";
import MyOrders from "../components/myOrders";



const Orders = () => {
    return (
        <>
            <Header />
                <div className="container w-[80%] mx-auto mt-10 mb-10 grid grid-cols-12 gap-6">
                    <div className="col1 col-span-3 hidden md:block">
                        <UserSidebar />
                    </div>

                    <div className="col2 col-span-12 md:col-span-9">
                        <h2 className="text-2xl font-bold text-center mt-2 mb-2 block md:hidden">
                            My Orders
                        </h2>
                        <MyOrders />
                    </div>
                </div>
            <Footer />
        </>
    );
}
export default Orders;
                