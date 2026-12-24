import PageHero from "../components/sections/shared/PageHero.jsx";
import Timeline from "../components/sections/journey/Timeline.jsx";

export default function Journey() {
  return (
    <>
      <PageHero pattern="journey" crumb="About" eyebrow="Our Journey" title="From" highlight="One Laptop" after="to 500+ Businesses" text="From a single laptop in Lucknow to 500+ businesses powered across India — this is the story of how Axsem Softwares was built, one sleepless night at a time." chip="Est. 2020 · Axsem Softwares" />
      <Timeline />
    </>
  );
}
