import './framer/styles.css'

import TextSliderFramerComponent from './framer/text-slider'
import TestimonialSectionFramerComponent from './framer/testimonial-section'
import PricingSectionFramerComponent from './framer/pricing-section'
import QuoteSectionFramerComponent from './framer/quote-section'
import FaqSectionFramerComponent from './framer/faq-section'
import CtaSectionFramerComponent from './framer/cta-section'
import PrimaryButtonFramerComponent from './framer/primary-button'
import HomeServiceCardFramerComponent from './framer/home-service-card'
import ClientSliderFramerComponent from './framer/client-slider'
import HeadingFramerComponent from './framer/heading'
import ProjectButtonFramerComponent from './framer/project-button'
import AwardCardFramerComponent from './framer/award-card'
import EducationPointFramerComponent from './framer/education-point'
import TagFramerComponent from './framer/tag'
import WorkCardFramerComponent from './framer/work-card'

export default function App() {
  return (
    <div className='flex flex-col items-center gap-3 '>
      <TextSliderFramerComponent.Responsive/>
      <TestimonialSectionFramerComponent.Responsive/>
      <PricingSectionFramerComponent.Responsive/>
      <QuoteSectionFramerComponent.Responsive/>
      <FaqSectionFramerComponent.Responsive/>
      <CtaSectionFramerComponent.Responsive/>
      <PrimaryButtonFramerComponent.Responsive
        OIgPjc99W={"DOWNLOAD CV/RESUME"}
        Ona_8uQ5B={"https://drive.google.com/file/d/1Issw97gs-kreC7QWev66jO6YC2FdF0L0/view?usp=drive_link"}
        UdbNikPXV={true}
      />
      <HomeServiceCardFramerComponent.Responsive/>
      <ClientSliderFramerComponent.Responsive/>
      <HeadingFramerComponent.Responsive
        cKc8R9lOZ={"AWARDS"}
      />
      <ProjectButtonFramerComponent.Responsive
        Rt0KTEHj_={"/contact"}
      />
      <AwardCardFramerComponent.Responsive
        JOsAZi8LO={"https://thefwa.com/"}
        mHtuG5qhV={"FWA"}
        szkEyGTd4={"Tesla"}
        tJGUkACRt={"FWA OF THE DAY"}
      />
      <EducationPointFramerComponent.Responsive
        wuGM9oDFL={"RMIT University"}
        zDoiFPok8={"Bachelor Degree of Design "}
      />
      <TagFramerComponent.Responsive
        tsWamiadC={"ART DIRECTION"}
      />
      <WorkCardFramerComponent.Responsive
        l6xd4nbfU={"FRAMER"}
        sVsNnQg0R={"UI/UX"}
        sWqSxKWG6={"AGENCIFY"}
        ubFhduwhk={""}
      />
    </div>
  );
};