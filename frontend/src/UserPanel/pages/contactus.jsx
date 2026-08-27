import React from "react";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import SupportForm from "../components/supportform";

const ContactUs = () => {
    return (
        <>
        <Header />
            <div className="custom-container mb-10">
                <h2 className="text-center text-3xl font-bold mt-10 mb-2 font-[anton]">Contact Us</h2> 
                <p className="text-center text-md mb-10">We are here to help you</p>
                <SupportForm />     
            </div>

        <Footer />
        
        </>
    );
};

export default ContactUs;