import React from "react";
import Navbar from "./components/Navbar";
import Profile from "./components/Portfolio";
import AboutUs from "./components/AboutUs";


export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <Navbar />

      {/* محتوى الصفحة (مع margin-top عشان الـ Navbar ثابت) */}
      <div className="pt-32">
        <Profile />
        <AboutUs />
      </div>
    </div>
  );
}



