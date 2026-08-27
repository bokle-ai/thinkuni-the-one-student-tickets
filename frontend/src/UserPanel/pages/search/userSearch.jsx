import Header from "../../shared/Header";
import Footer from "../../shared/Footer";
import React, { useState, useEffect } from "react";
import Title from "../../shared/Title";
import SearchFood from "../../components/UserSearch/searchFood";
import SearchFashion from "../../components/UserSearch/searchFashion";
import SearchCareer from "../../components/UserSearch/searchCareer";
import SearchStays from "../../components/UserSearch/searchStay";
import SearchEducation from "../../components/UserSearch/searchEducation";
import SearchEntertainment from "../../components/UserSearch/searchEntertainment";

const UserSearchPage = () => {
  const [featureFlags, setFeatureFlags] = useState(true);
  return (
    <>
    <Header />
    <div className="custom-container mx-auto md:px-4 py-6 container">
        <div className="flex justify-center items-center">
          <Title fontSize="text-3xl text-center" text="Results for your search..." />
        </div>
          <SearchFood/>
          <SearchFashion/>
          <SearchEntertainment/>
          <SearchCareer/>
          <SearchStays/>
          <SearchEducation/>
    </div>
    <Footer />
    </>
  );

};

export default UserSearchPage;
