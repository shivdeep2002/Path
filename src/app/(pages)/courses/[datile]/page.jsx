import Image from "next/image";

// 1. Teeno data sources ko import kiya
import upscCourses from "@/app/data/Upsc_card.json";
import CGPSCCourses from "@/app/data/CGPSC.json";
import OtherCourses from "@/app/data/OtherCourse.json";

// Helper function: Teeno arrays ko ek jagah merge karke course dundhne ke liye
function getCourseBySlug(slug) {
  const allCourses = [...upscCourses, ...CGPSCCourses, ...OtherCourses];
  return allCourses.find((item) => item.slug === slug);
}

// 2. SEO Improvement: Dynamic Metadata Generation for Google/Search Engines
export async function generateMetadata({ params }) {
  const { datile } = await params;
  const course = getCourseBySlug(datile);

  if (!course) {
    return {
      title: "Course Not Found | PATH IAS Academy",
    };
  }

  return {
    title: `${course.title} - Online/Offline Course | PATH IAS Academy`,
    description: `Enroll in ${course.title}. Expert guidance, structured syllabus, and premium study materials at PATH IAS Academy.`,
    openGraph: {
      title: course.title,
      description: `Prepare for civil services with ${course.title}.`,
      images: [{ url: course.image }],
    },
  };
}

export default async function CourseDetails({ params }) {
  const { datile } = await params;

  // Dynamic slug se merge kiye huye data me se course dundha
  const course = getCourseBySlug(datile);

  // 3. Fallback UI for Missing Course (SEO Friendly)
  if (!course) {
    return (
      <main className="max-w-6xl mx-auto py-20 px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Course Not Found</h1>
        <p className="mt-2 text-gray-600">The course you are looking for does not exist or has been moved.</p>
      </main>
    );
  }

  return (
    // 4. Semantic <main> tag and Responsive Padding (Mobile, Tablet, Desktop)
    <main className="max-w-6xl mx-auto py-6 md:py-12 px-4 sm:px-6 lg:px-8">

      {/* Grid Layout for Desktop (Side-by-Side) and Stacked for Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">

        {/* Responsive Image Container */}
        <div className="w-full relative aspect-[16/10] md:aspect-square lg:aspect-[16/11] rounded-xl overflow-hidden shadow-sm">
          <Image
            src={course.image}
            alt={course.title}
            fill
            priority // SEO and LCP performance boost
            sizes="(max-w-7xl) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* Course Content Details */}
        <div className="flex flex-col justify-center">

          {/* Main H1 Tag for SEO Keyword Target */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
            {course.title}
          </h1>
          <div className="mt-6">
            <h2 className="text-xl font-semibold text-gray-900">About this Course</h2>
            <p className="mt-2 text-base text-gray-600 leading-relaxed">
              {course.description}
            </p>
          </div>
          <div className="flex items-center  gap-2 mt-3">
            <span className="text-xl sm:text-2xl font-semibold text-gray-900 ">
              ₹ {course.price?.toLocaleString('en-IN')}
            </span>
            {course.oldPrice && (
              <span className="text-gray-500 text-sm line-through">
                ₹{course.oldPrice}
              </span>
            )}
          </div>

          {/* Sub-details (Slug / Category info) */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs sm:text-sm font-medium tracking-wide uppercase text-gray-500">
              Course Code / Slug
            </p>
            <p className="text-sm sm:text-base font-mono text-gray-700 mt-1">
              {course.slug}
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}