import React from 'react';
import HeroSection from '@/components/courses_components/HeroSection';
import CoursesSection from '@/components/UpscCourses';
import YearWiseSuccess from '@/components/courses_components/YearWiseSuccess';
import ToppersChoice from '@/components/courses_components/ToppersChoice';
import CTASection from '@/components/CTASection';
import MobileAppSection from '@/components/MobileAppSection';
import FAQSection from '@/components/FAQSection';

// Icons
import { FaArrowRight, FaCalendarDays } from "react-icons/fa6";

// JSON Data
import upscCourses from "@/app/data/Upsc_card.json";
import CGPSCCourses from "@/app/data/CGPSC.json";
import OtherCourses from "@/app/data/OtherCourse.json";
import faqs from "@/app/data/CourseFaq.json";

// 1. SEO Metadata (Next.js App Router ke liye best hai)
export const metadata = {
  title: 'Best UPSC & CGPSC Coaching | PATH IAS Academy',
  description: 'Join PATH IAS Academy for comprehensive UPSC, CGPSC, and other civil services exam preparation with expert guidance, toppers choices, and proven success tracks.',
  keywords: 'UPSC courses, CGPSC coaching, Civil Services preparation, PATH IAS Academy, Online IAS classes',
  openGraph: {
    title: 'Best UPSC & CGPSC Coaching | PATH IAS Academy',
    description: 'Prepare with clarity, confidence, and expert guidance.',
    type: 'website',
  },
};

const Page = () => {
  const cgpscButtons = [
    {
      text: "Enroll Now",
      icon: FaArrowRight,
      variant: "secondary",
      href: "#",
    },
    {
      text: "Schedule a Free Demo",
      icon: FaCalendarDays,
      variant: "primary",
      href: "#",
    },
  ];

  return (
    // 2. Semantic Wrapper & Responsive Padding
    <main className="w-full min-h-screen space-y-16 md:space-y-24 pb-12">
      
      {/* Hero Section (H1 should be inside this component for SEO) */}
      <HeroSection />

      {/* 3. Courses Sections Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24">
        
        <CoursesSection
          sectionTitle="UPSC Courses"
          sectionDescription="Comprehensive preparation tracks for India's most prestigious civil services examination."
          courses={upscCourses}
          buttonText="VIEW UPSC DETAILS"
        />

        <CoursesSection
          sectionTitle="CGPSC Courses"
          sectionDescription="Comprehensive preparation tracks for State Civil Services examination with state-specific modules."
          courses={CGPSCCourses}
          buttonText="VIEW CGPSC DETAILS"
        />

        <CoursesSection
          sectionTitle="Other Competitive Courses"
          sectionDescription="Targeted preparation tracks for various prestigious government and civil services examinations."
          courses={OtherCourses}
          buttonText="VIEW DETAILS"
        />

      </div>

      {/* 4. Social Proof & Trust Sections */}
      <YearWiseSuccess />
      <ToppersChoice />

      {/* 5. Conversion & Engagement */}
      <CTASection
        title="Start Your UPSC or CGPSC Preparation Today"
        description="Join PATH IAS Academy and prepare with clarity, confidence, and expert guidance. Enroll now and take the first step towards your dream career in civil services."
        buttons={cgpscButtons}
      />

      <MobileAppSection />

      {/* 6. FAQ Section (Great for Google Schema/Rich Snippets) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Your roadmap to clarity starts with these answers."
          faqs={faqs}
        />
      </div>

    </main>
  );
};

export default Page;