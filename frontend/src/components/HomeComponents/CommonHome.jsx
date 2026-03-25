import React from "react";
import Hero from "./HeroSection/Hero";
import OurSuccess from "./OurSuccess/OurSuccess";
import CloudSoftware from "./CloudSoftware/CloudSoftware";
import WhatIsSection from "./WhatIsSection/WhatIsSection";
import OurFeatures from "./Features/OurFeatures";
import Testimonials from "./TestimonialScction/Testimonials";
import LatestNews from "./LatestNewsSection/LatestNews";
import Footer from "../Footer/Footer";

const CommonHome = () => {
  return (
    <>
      <main>
        <Hero />
        <OurSuccess />
        <CloudSoftware />
        <WhatIsSection />
        <OurFeatures />
        <Testimonials />
        <LatestNews />
      </main>
      <Footer />
    </>
  );
};

export default CommonHome;
