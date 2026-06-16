"use client";

import React, { useState } from "react";

// Single FAQ Item
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className={`w-full text-left bg-[#f2f4fc] border border-gray-100 rounded-lg p-4 sm:p-5 md:p-6 flex justify-between items-center transition-all duration-300 hover:bg-[#e6eaf5] ${
          isOpen ? "border-[#3f51b5] ring-2 ring-[#3f51b5]/20" : ""
        }`}
      >
        <span className="text-sm sm:text-base md:text-lg lg:text-xl font-medium text-[#1a1c32] pr-4">
          {question}
        </span>

        <svg
          className={`w-5 h-5 md:w-6 md:h-6 transition-transform duration-300 flex-shrink-0 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100 mt-3 md:mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border border-gray-100 p-4 sm:p-5 md:p-6 rounded-lg text-[#555a6d] text-sm md:text-base leading-6">
          {answer}
        </div>
      </div>
    </div>
  );
};

// Main FAQ Section
export default function FAQSection({
  title = "Frequently Asked Questions",
  subtitle = "Your roadmap to clarity starts with these answers.",
  faqs = [],
}) {
  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-[#f8f9ff] py-10 sm:py-14 md:py-20 px-4"
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-8 md:mb-12">
          <h2
            id="faq-heading"
            className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-extrabold text-[#1a1c32] mb-3 md:mb-4"
          >
            {title}
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[#555a6d] max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-3 md:space-y-4">
          {faqs.map((item, index) => (
            <FAQItem
              key={item.id || index}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}