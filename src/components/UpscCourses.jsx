"use client";

import Link from "next/link";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6";

export default function CoursesSection({
  title,
  description,
  sectionTitle,
  sectionDescription,
  courses,
  buttonText,
}) {
  return (
    <section
      className="py-8 md:py-12 m-0"
      aria-labelledby="courses-heading"
    >
      <div className="max-w-7xl mx-auto px-4 m-0 sm:px-6">

        {/* Main Heading */}
        <div className="text-center mb-8 md:mb-10">
          <h2
            id="courses-heading"
            className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-slate-900">
            {title}
          </h2>

          <p className="mt-3 text-gray-600 max-w-4xl mx-auto text-xs sm:text-sm md:text-base leading-6">
            {description}
          </p>
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b border-sky-500 mb-6">
          <div>
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-slate-900">
              {sectionTitle}
            </h3>

            <p className="text-gray-600 text-xs sm:text-sm md:text-base mt-1 leading-5 md:leading-6">
              {sectionDescription}
            </p>
          </div>

          <button
            className="
      mt-4 md:mt-0
      w-full md:w-auto
      flex items-center justify-center gap-2
      bg-sky-500 hover:bg-sky-600
      text-white
      px-5 py-3
      rounded-md
      text-sm font-semibold
      transition-colors
      -mb-3
    "
          >
            {buttonText}
            <FaArrowRight />
          </button>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {courses.map((course) => (
            <article
              key={course.id}
              className="
                bg-white
                rounded-2xl
                shadow-md
                overflow-hidden
                hover:shadow-lg
                transition-shadow
                h-full
                flex
                flex-col
              "
            >
              {/* Image */}
              <Link href={`/courses/${course.slug}`}>
                <div className="relative h-48 sm:h-52">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </Link>

              {/* Content */}
              <div className="p-4 flex flex-col flex-1">

                <span className="text-[10px] uppercase text-gray-400">
                  {course.category || "Course"}
                </span>

                <h3 className="font-semibold text-lg mt-2 line-clamp-2">
                  {course.title}
                </h3>

                <div className="flex flex-wrap gap-2 text-xs text-gray-500 mt-3">
                  <span>{course.duration}</span>
                  <span>•</span>
                  <span>{course.mode}</span>
                  <span>•</span>
                  <span>{course.language}</span>
                </div>

                <div className="flex items-center gap-2 mt-3">
                  <span className="text-lg font-bold">
                    ₹{course.price}
                  </span>

                  {course.oldPrice && (
                    <span className="text-gray-500 text-sm line-through">
                      ₹{course.oldPrice}
                    </span>
                  )}
                </div>

                {/* Push Buttons Bottom */}
                <div className="mt-auto pt-5 flex gap-3">
                  <Link
                    href={`/courses/${course.slug}`}
                    className="
                      flex-1
                      border border-gray-300
                      py-2
                      rounded
                      text-sm
                      text-center
                    "
                  >
                    View Details
                  </Link>

                  <Link
                    href={`/courses/${course.slug}`}
                    className="
                      flex-1
                      bg-sky-500
                      text-white
                      py-2
                      rounded
                      text-sm
                      text-center
                      hover:bg-sky-600
                    "
                  >
                    Enroll Now
                  </Link>
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}