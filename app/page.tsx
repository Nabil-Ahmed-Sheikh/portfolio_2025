'use client';
import AboutSection from "./components/AboutSection/AboutSection";
import HeroSection from "./components/HeroSection/HeroSection";
import EducationSection from "./components/EducationSection/EducationSection";
import ExperienceSection from "./components/ExperienceSection/ExperienceSection";
import SkillSection from "./components/SkillSection/SkillSection";
import VerticalButton from "./components/VerticalButton/VerticalButton";
import { useRouter } from "next/navigation";





export default function Home() {

  const router = useRouter();

  const handleProjectsClick = () => {
    router.push("/projects");
  };

  const handleContactClick = () => {
    router.push("/contact");
  }


  return (
    <>
      <VerticalButton name="Contact Me" onClick={handleContactClick} />
      <VerticalButton name="Projects" onClick={handleProjectsClick} top="40%" />
      <VerticalButton name="Blogs" onClick={() => window.open("https://medium.com/@nabil.ahmednsu")} top="55%" />
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <ExperienceSection />
      <SkillSection />
      
    </>
  );
}
// 'use client';
// import AboutSection from "./components/AboutSection/AboutSection";
// import HeroSection from "./components/HeroSection/HeroSection";
// import EducationSection from "./components/EducationSection/EducationSection";
// import ExperienceSection from "./components/ExperienceSection/ExperienceSection";
// import SkillSection from "./components/SkillSection/SkillSection";
// import { motion } from "motion/react";

// export default function Home() {
//   return (
//     <>
//       <style>{`
//         .no-scrollbar {
//           -ms-overflow-style: none; /* IE and Edge */
//           scrollbar-width: none; /* Firefox */
//         }
//         .no-scrollbar::-webkit-scrollbar {
//           display: none; /* Chrome, Safari, Opera */
//         }
//       `}</style>

//       {/* outer container is scrollable and uses CSS scroll snap so each child "jumps" into place */}
//       <motion.div
//         className="no-scrollbar"
//         style={{
//           height: "90vh",
//           overflowY: "auto",
//           scrollSnapType: "y mandatory",
//           WebkitOverflowScrolling: "touch",
//         }}
//       >
//         <motion.section
//           style={{ height: "90vh", scrollSnapAlign: "start" }}
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//         >
//           <HeroSection />
//         </motion.section>

//         <motion.section
//           style={{ height: "90vh", scrollSnapAlign: "start" }}
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//         >
//           <AboutSection />
//         </motion.section>

//         <motion.section
//           style={{ height: "90vh", scrollSnapAlign: "start" }}
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//         >
//           <EducationSection />
//         </motion.section>

//         <motion.section
//           style={{ height: "90vh", scrollSnapAlign: "start" }}
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//         >
//           <ExperienceSection />
//         </motion.section>

//         <motion.section
//           style={{ height: "90vh", scrollSnapAlign: "start" }}
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//         >
//           <SkillSection />
//         </motion.section>
//       </motion.div>
//     </>
//   );
// }
