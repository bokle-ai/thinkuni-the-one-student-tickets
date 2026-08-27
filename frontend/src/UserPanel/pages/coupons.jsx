import { useState } from "react";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import UserSidebar from "../shared/userSidebar";
import Cooking from "./cooking"
import MyCoupons from "../components/myCoupons";


const Coupons = () => {
    const [active , setActive] = useState(true);

    return (
        <>
            <Header />
                <div className="container w-[80%] mx-auto mt-10 mb-10 grid grid-cols-12 gap-6">
                    <div className="col1 col-span-3 hidden md:block">
                        <UserSidebar />
                    </div>
                    {
                        !active && (
                            <div className="col2 col-span-12 md:col-span-9">
                                <Cooking/>
                            </div>
                        )
                    }

                    {
                        active && (
                            <div className="col2 col-span-12 md:col-span-9">
                               <MyCoupons />
                            </div>
                        )
                    }

                </div>
            <Footer />
        </>
        
    );
}
export default Coupons;
                