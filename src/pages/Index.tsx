import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import BeyondCodeSection from "@/components/BeyondCodeSection";
import GitHubActivitySection from "@/components/GitHubActivitySection";
import ContactSection from "@/components/ContactSection";
import { meta } from "@/content/profile";
import { useDocumentMeta } from "@/hooks/use-document-meta";

const Index = () => {
  const { hash } = useLocation();
  useDocumentMeta(meta.title, meta.description);

  // Arriving from a case study via "/#section": scroll once the section exists.
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  }, [hash]);

  return (
    <MotionConfig reducedMotion="user">
      <Layout>
        <HeroSection />
        <ProjectsSection />
        <GitHubActivitySection />
        <ExperienceSection />
        <SkillsSection />
        <AboutSection />
        <EducationSection />
        <BeyondCodeSection />
        <ContactSection />
      </Layout>
    </MotionConfig>
  );
};

export default Index;
