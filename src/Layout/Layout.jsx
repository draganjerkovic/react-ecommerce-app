import React from "react";
import Footer from "../Components/Footer.jsx";
import Header from "../Components/Header.jsx";
import Navigation from "../Components/Navigation.jsx";
import { Outlet } from "react-router-dom";
function Layout() {
  return (
    <>
      <Header />
      <Navigation />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default Layout;
