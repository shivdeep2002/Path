import CTASection from "@/components/CTASection";
import EnquirySection from "@/components/EnquirySection";
import FAQSection from "@/components/FAQSection";
import HeroSection from "@/components/HeroSection";
import MobileAppSection from "@/components/MobileAppSection";
import WhyChoose from "@/components/WhyChoose";
import CoursesSection from "@/components/UpscCourses";

import faqs from "@/app/data/faqData.json";
import upscCourses from "@/app/data/Upsc_card.json";

import {
  FaPhone,
  FaGraduationCap,
  FaDownload,
} from "react-icons/fa6";

export const metadata = {
  title:
    "PATH IAS Academy | Best UPSC Online Coaching & IAS Preparation",

  description:
    "Join PATH IAS Academy for UPSC Foundation Courses, Test Series, Mentorship, Interview Guidance and Complete IAS Preparation.",

  keywords: [
    "UPSC Coaching",
    "IAS Preparation",
    "UPSC Online Courses",
    "Civil Services Exam",
    "UPSC Mentorship",
  ],
};

const upscButtons = [
  {
    text: "Book Free Counseling",
    icon: FaPhone,
    variant: "primary",
    href: "/contact",
  },
  {
    text: "Enroll in UPSC Course",
    icon: FaGraduationCap,
    variant: "secondary",
    href: "/courses",
  },
  {
    text: "Download Brochure",
    icon: FaDownload,
    variant: "secondary",
    href: "/brochure",
  },
];

export default function Home() {
  return (
    <main className="flex flex-col flex-1 bg-zinc-50 dark:bg-black font-sans">

      <HeroSection />

      <WhyChoose />

      <CoursesSection
        title="UPSC Courses Offered by PATH IAS Academy"
        description={`
          PATH IAS Academy offers a complete range of UPSC programs,
          including Undergraduate Programs, Foundation Courses,
          Prelims & Mains Test Series, Interview Guidance and
          Dedicated Mentorship Programs.

          These courses are designed to support aspirants at every
          stage—from early preparation to final selection—with
          structured learning, testing and personalised guidance.
        `}
        sectionTitle="UPSC Courses"
        sectionDescription="Comprehensive preparation tracks for India's most prestigious civil services examination."
        buttonText="VIEW UPSC DETAILS"
        courses={upscCourses}
      />

      <CTASection
        title="Ready to Start Your UPSC Journey?"
        description="Crack India's toughest exam with experienced mentors. New batches starting soon."
        buttons={upscButtons}
      />

      <MobileAppSection />

      <FAQSection
        title="Frequently Asked Questions"
        subtitle="Your roadmap to clarity starts with these answers."
        faqs={faqs}
      />

      <EnquirySection />

    </main>
  );
}