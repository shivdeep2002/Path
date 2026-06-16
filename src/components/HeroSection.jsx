import { MdOutlineFileDownload } from "react-icons/md";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      className="w-full"
      aria-labelledby="hero-heading"
    >
      {/* Hero Banner */}
      <div className="w-full overflow-hidden">
        <Image
          src="/images/banner_1.png"
          alt="UPSC Foundation New Batch 2026 - Online IAS Preparation Course"
          width={1920}
          height={800}
          priority
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Hero Content */}
      <div className="py-6 sm:py-8 md:py-12 lg:py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1
            id="hero-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
          >
            Best UPSC Online Courses for IAS Exam
            <span className="block mt-2">
              Preparation in India
            </span>
          </h1>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Complete UPSC preparation programs designed to help
            aspirants clear the Civil Services Examination with
            structured learning, expert guidance, and comprehensive
            study materials.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
            <button
              className="
                w-full sm:w-auto
                bg-yellow-500
                hover:bg-yellow-600
                transition-colors
                text-black
                font-semibold
                px-5 py-2.5
                sm:px-6 sm:py-3
                rounded-full
              "
            >
              Explore Courses
            </button>

            <button
              className="
                w-full sm:w-auto
                bg-sky-500
                hover:bg-sky-600
                transition-colors
                text-white
                flex items-center justify-center gap-2
                font-semibold
                px-5 py-2.5
                sm:px-6 sm:py-3
                rounded-full
              "
            >
              <MdOutlineFileDownload size={20} />
              Download Brochure
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}