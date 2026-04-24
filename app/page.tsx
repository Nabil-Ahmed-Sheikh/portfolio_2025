'use client';
import AboutSection from "./components/AboutSection/AboutSection";
import HeroSection from "./components/HeroSection/HeroSection";
import EducationSection from "./components/EducationSection/EducationSection";
import ExperienceSection from "./components/ExperienceSection/ExperienceSection";
import SkillSection from "./components/SkillSection/SkillSection";
import VerticalButton from "./components/VerticalButton/VerticalButton";

export default function Home() {
  return (
    <>
      <VerticalButton name="Contact Me" href="/contact" />
      <VerticalButton name="Projects" href="/projects" top="40%" />
      <VerticalButton name="Blogs" href="https://medium.com/@nabil.ahmednsu" external top="55%" />
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <ExperienceSection />
      <SkillSection />
    </>
  );
}
