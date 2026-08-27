import React from "react";
import { Link, useLocation } from "react-router-dom";

const UserSidebar = () => {
    const buttons = [
        "My Profile",
        "My Orders",
        "Coupons",
        "Address",
        "Support",
        "Logout"
    ];

    const links = [
        "/my-account",
        "/my-orders",
        "/coupons",
        "/address",
        "/support",
        "/logout"
    ];

    const location = useLocation();
    const activeIndex = links.indexOf(location.pathname); 

    return (
        //desktop view
        <div className="shadow-lg rounded">
            {buttons.map((buttonText, index) => (
                <Link key={index} to={links[index]}>
                    <button
                        className={`w-full py-2 px-4 my-2 transition duration-300 ease-in-out transform hover:scale-105 rounded 
                        ${index === activeIndex ? "bg-[#f6f6e9] text-[#FF7A00]" : ""} 
                        ${buttonText === "Logout" ? "text-red-600" : ""}`}
                    >
                        {buttonText}
                    </button>
                </Link>
            ))}
        </div>
    );
}

export default UserSidebar;
