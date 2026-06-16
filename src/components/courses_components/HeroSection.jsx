import { MdOutlineFileDownload } from "react-icons/md";
import { IoMdCall } from "react-icons/io";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="w-full m-0">
      {/* Banner Image Wrapper with aspect ratio control */}
<div className="w-full">
  <Image
    src="/images/banner_2.png"
    alt="UPSC Foundation New Batch 2026 - PATH IAS Academy"
    width={1920} // Aapki image ki actual width (approx)
    height={1080} // Aapki image ki actual height (approx)
    priority // Fast loading aur LCP score ke liye zaroori hai
    className="w-full h-auto object-contain"
  />
</div>

      {/* Content Section with Responsive Padding */}
      <div className="py-8 px-4 sm:py-12 md:py-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* SEO Improvement: Changed h2 to h1 for the primary page title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
            Best UPSC, CGPSC, ACF & Other Courses
          </h1>

          {/* Responsive Heading for Academy Name */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mt-2">
            Online | Path IAS Academy
          </h2>

          {/* Responsive Body Text */}
          <p className="mt-4 md:mt-6 text-sm sm:text-base text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Choose the right UPSC, CGPSC, ACF and other state PSC programs courses based on your preparation
            stage. Pathias Academy offers structured coaching programs, integrated courses, test series, mentoring,
            and interview guidance designed to deliver results.
          </p>

          {/* Responsive Buttons Layout (Stack on ultra-small mobile, flex on rest) */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 mt-8">
            <button className="w-full sm:w-auto flex gap-2 items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-black font-medium px-6 py-3 rounded-full transition-colors duration-200">
              <IoMdCall className="flex-shrink-0" />
              <span>Get Started</span>
            </button>

            <button className="w-full sm:w-auto bg-sky-500 hover:bg-sky-600 text-white flex gap-2 items-center justify-center font-medium px-6 py-3 rounded-full transition-colors duration-200">
              <MdOutlineFileDownload size={20} className="flex-shrink-0" />
              <span>Download Brochure</span>
            </button>
          </div>
          
        </div>
      </div>
    </section>
  );
}