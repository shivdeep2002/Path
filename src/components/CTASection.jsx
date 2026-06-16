import Link from "next/link";
import React from "react";

export default function CTASection({
  title = "Ready to Start Your Civil Service Career?",
  description = "Join thousands of successful aspirants. Get the guidance, resources, and environment you need to excel in the world's toughest examination.",
  buttons = [],
  stats = [
    { value: "100%", label: "Syllabus Covered" },
    { value: "Personalized", label: "Mentoring" },
    { value: "Hybrid", label: "Learning Modes" },
  ],
}) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-gradient-to-b from-[#066D9E] to-[#0A9FE5] text-white py-10 sm:py-12 md:py-16 lg:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">

        {/* Heading */}
        <h2
          id="cta-heading"
          className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold leading-tight"
        >
          {title}
        </h2>

        {/* Description */}
        <p className="mt-4 sm:mt-5 max-w-2xl mx-auto text-xs sm:text-sm md:text-base lg:text-lg text-gray-100 leading-6">
          {description}
        </p>

        {/* Buttons */}
        {buttons.length > 0 && (
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            {buttons.map((btn, index) => {
              const Icon = btn.icon;

              return (
                <Link
                  key={index}
                  href={btn.href}
                  aria-label={btn.text}
                  className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium transition flex items-center justify-center gap-2 whitespace-nowrap ${btn.variant === "primary"
                      ? "bg-yellow-400 text-black hover:bg-yellow-500"
                      : "border border-white text-white hover:bg-white hover:text-sky-700"
                    }`}
                >
                  {Icon && <Icon size={15} />}
                  {btn.text}
                </Link>
              );
            })}
          </div>
        )}

        {/* Stats */}
        {stats.length > 0 && (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
            {stats.map((stat, index) => (
              <div key={index}>
                <strong className="block font-bold text-base sm:text-lg">
                  {stat.value}
                </strong>

                <p className="text-[11px] sm:text-xs uppercase tracking-wider text-gray-200 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}