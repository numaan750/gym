import React from "react";
import Hero from "./Hero";
import PlannerGuide from "./PlannerGuide";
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

const Main = ({ copy, appStoreUrl }) => {
  return (
    <main>
      <Hero appStoreUrl={appStoreUrl} copy={copy.hero} />
      <PlannerGuide copy={copy.planner} />
      <StrongerSection copy={copy.routines} />
      <FitnessFeatures copy={copy.features} />
      <GoalsSection copy={copy.goals} />
      <ProgressSection copy={copy.progress} />
      <ExploreWorkouts appStoreUrl={appStoreUrl} copy={copy.explore} />
      <AboutUs copy={copy.about} />
      <AboutLiftPlan appStoreUrl={appStoreUrl} copy={copy.download} />
      <UsersFeedback copy={copy.reviews} />
      <FaqSection copy={copy.faq} />
      <ContactSection copy={copy.contact} />
    </main>
  );
};

export default Main;
