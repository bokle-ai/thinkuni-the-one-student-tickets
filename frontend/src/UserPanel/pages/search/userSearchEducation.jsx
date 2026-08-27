import Header from "../../shared/Header";
import Footer from "../../shared/Footer";
import React, { useState, useEffect } from "react";
import Title from "../../shared/Title";
import EducationProductCard from "../../shared/EducationProductCard";

const UserSearchEducation = () => {
    const [showAll, setShowAll] = useState(false);
    const [data, setData] = useState([
        {
            id: 1,
            name: 'Web Development Bootcamp',
            imageUrl: 'https://placehold.co/600x400/png',
            price: 49.99,
            rating: 4.7,
            duration: '30h 45min',
            lessons: '15 Lessons',
            level: 'Beginner',
            instructor: 'John Doe',
          },
          {
            id: 2,
            name: 'Data Science Masterclass',
            imageUrl: 'https://placehold.co/600x400/png',
            price: 59.99,
            rating: 4.8,
            duration: '40h 20min',
            lessons: '20 Lessons',
            level: 'Advanced',
            instructor: 'Dr. Liam Morgan',
          },
          {
            id: 3,
            name: 'Graphic Design Essentials',
            imageUrl: 'https://placehold.co/600x400/png',
            price: 39.99,
            rating: 4.6,
            duration: '20h 10min',
            lessons: '10 Lessons',
            level: 'Intermediate',
            instructor: 'Emily Carter',
          },
          {
            id: 4,
            name: 'Python for Beginners',
            imageUrl: 'https://placehold.co/600x400/png',
            price: 29.99,
            rating: 4.5,
            duration: '15h 30min',
            lessons: '8 Lessons',
            level: 'Beginner',
            instructor: 'Alex Brown',
          },
          {
            id: 5,
            name: 'Machine Learning A-Z',
            imageUrl: 'https://placehold.co/600x400/png',
            price: 64.99,
            rating: 4.9,
            duration: '45h 00min',
            lessons: '25 Lessons',
            level: 'Advanced',
            instructor: 'Sarah Johnson',
          },
          {
            id: 6,
            name: 'UI/UX Design Crash Course',
            imageUrl: 'https://placehold.co/600x400/png',
            price: 34.99,
            rating: 4.4,
            duration: '18h 15min',
            lessons: '12 Lessons',
            level: 'Intermediate',
            instructor: 'Michael Lee',
          },
          {
            id: 7,
            name: 'React JS from Scratch',
            imageUrl: 'https://placehold.co/600x400/png',
            price: 44.99,
            rating: 4.7,
            duration: '25h 50min',
            lessons: '14 Lessons',
            level: 'Intermediate',
            instructor: 'Jessica Kim',
          },
          {
            id: 8,
            name: 'Cybersecurity Fundamentals',
            imageUrl: 'https://placehold.co/600x400/png',
            price: 54.99,
            rating: 4.6,
            duration: '28h 00min',
            lessons: '16 Lessons',
            level: 'Beginner',
            instructor: 'David Chen',
          },
    ]);
  
  
    return (
        <>
        <Header/>
        <div className="container mx-auto md:px-4 py-6 custom-container">
        <div className="mb-8 flex justify-center items-center">
          <Title fontSize="text-3xl text-center" text="Results for your search..." />
        </div>
        { 
            data.length == 0 ? (
            <div className="mb-8 flex justify-center items-center">
              <Title fontSize="text-3xl text-center" text="No result found" />
            </div> ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 w-full">
            {data.map((item, index) => (
              <EducationProductCard key={index} data={item} />
            ))}
            </div>
            )
          }
        <div className="mt-8 border-t border-gray-700 w-full" />
      </div>
      <Footer/>
        </>
        
      
  );

};

export default UserSearchEducation;
