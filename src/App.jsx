import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout";
import HomePage from "@/pages/HomePage";
import AboutUsPage from "@/pages/AboutUsPage";
import MinistriesPage from "@/pages/MinistriesPage";
import EventsPage from "@/pages/EventsPage";
import PhotoGalleryPage from "@/pages/PhotoGalleryPage";
import DonatePage from "@/pages/DonatePage";
import ContactUsPage from "@/pages/ContactUsPage";
import ChurchLandingPage from "@/pages/church/LandingPage";
import ScrollToTop from "@/components/ScrollToTop";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutUsPage />} />
          <Route path="causes" element={<MinistriesPage />} />
          <Route path="join-us" element={<EventsPage />} />
          <Route path="gallery" element={<PhotoGalleryPage />} />
          <Route path="donate" element={<DonatePage />} />
          <Route path="contact" element={<ContactUsPage />} />
          {/* You can add a 404 page here later */}
          {/* <Route path="*" element={<NotFoundPage />} /> */}
        </Route>
        <Route path="/church" element={<ChurchLandingPage />} />
      </Routes>
    </Router>
  );
}

export default App;
