import React from "react";
import {Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About"
import Doctors from "./pages/Doctors"
import Login from "./pages/Login"
import Contact from "./pages/Contact"
import MyProfile from "./pages/MyProfile"
import MyAppointments from "./pages/MyAppointment"
import Appointment from "./pages/Appointmet"
import Navbar from "./components/Navbar";



function App() {
  return (
    <>
      <div className=".mx-4 sm:mx-[10%]">

        {/* Here we add the navbar outside the routes to make it visible on the all the other components*/}
        <Navbar/>

        {/* This is routes bundle section */}
        <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/about" element={<About/>}></Route>
          <Route path="/doctors" element={<Doctors/>}></Route>
          <Route path="/doctors/:speciality" element={<Doctors/>}></Route>
          <Route path="/login" element={<Login/>}></Route>
          <Route path="/contact" element={<Contact/>}></Route>
          <Route path="/my-profile" element={<MyProfile/>}></Route>
          <Route path="/my-appointments" element={<MyAppointments/>}></Route>
          <Route path="/my-appointments/:docId" element={<Appointment/>}></Route>
        
        </Routes>
      </div>
    </>
  );
}

export default App;
