import React from "react";
import Hero from "./Hero";
import StrongerSection from "./StrongerSection";
import FitnessFeatures from "./FitnessFeatures";
import GoalsSection from "./GoalsSection";
import ProgressSection from "./ProgressSection";
import ExploreWorkouts from "./ExploreWorkouts";
import AboutUs from "./AboutUs";
import AboutLiftPlan from "./AboutLiftPlan";
import UsersFeedback from "./UsersFeedback";
import FaqSection from "./FaqSection";
import ContactSection from "./ContactSection";

const Main = () => {
  return (
    <div>
      <Hero />
      <StrongerSection />
      <FitnessFeatures />
      <GoalsSection />
      <ProgressSection />
      <ExploreWorkouts />
      <AboutUs />
      <AboutLiftPlan />
      <UsersFeedback />
      <FaqSection />
      <ContactSection />
    </div>
  );
};

export default Main;
