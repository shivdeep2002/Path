"use client";

import React, { useState } from "react";

const EnquirySection = () => {
  const [formData, setFormData] = useState({
    studentName: "",
    contactNumber: "",
    selectExam: "UPSC",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Enquiry Data Submitted:", formData);
  };

  return (
    <section
      aria-labelledby="enquiry-heading"
      className="w-full bg-white py-10 sm:py-14 md:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

        {/* Left Content */}
        <div className="space-y-4 md:space-y-6">
          <h2
            id="enquiry-heading"
            className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight"
          >
            Have Questions About
            <br />
            Your Preparation?
          </h2>

          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-slate-600 font-medium max-w-md">
            Submit Your Enquiry Today and Take the First Step Towards Your Dream Career.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-[#edf7fe] rounded-2xl p-4 sm:p-6 md:p-8 shadow-sm border border-[#d6ecfa] w-full md:max-w-md md:ml-auto">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Student Name */}
            <div>
              <label
                htmlFor="studentName"
                className="block text-sm font-semibold text-slate-500 mb-1.5"
              >
                Student Name
              </label>

              <input
                id="studentName"
                type="text"
                name="studentName"
                placeholder="Enter Student Name"
                value={formData.studentName}
                onChange={handleChange}
                className="w-full bg-white border border-slate-300 rounded-lg px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                required
              />
            </div>

            {/* Contact Number */}
            <div>
              <label
                htmlFor="contactNumber"
                className="block text-sm font-semibold text-slate-500 mb-1.5"
              >
                Contact Number
              </label>

              <div className="flex bg-white border border-slate-300 rounded-lg focus-within:ring-2 focus-within:ring-blue-400 transition overflow-hidden">
                <span className="bg-slate-50 text-slate-500 px-3 py-2.5 border-r border-slate-200 text-sm font-medium flex items-center">
                  +91
                </span>

                <input
                  id="contactNumber"
                  type="tel"
                  name="contactNumber"
                  placeholder="Phone Number"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  maxLength={10}
                  className="w-full px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Exam Dropdown */}
            <div>
              <label
                htmlFor="selectExam"
                className="block text-sm font-semibold text-slate-500 mb-1.5"
              >
                Select Exam
              </label>

              <div className="relative">
                <select
                  id="selectExam"
                  name="selectExam"
                  value={formData.selectExam}
                  onChange={handleChange}
                  className="w-full bg-white border border-slate-300 rounded-lg px-4 py-2.5 text-slate-800 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-400 transition cursor-pointer"
                >
                  <option value="UPSC">UPSC</option>
                  <option value="CGPSC">CGPSC</option>
                  <option value="Other">Other Exams</option>
                </select>

                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-600">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-sky-500 hover:bg-sky-600 text-white font-medium py-3 rounded-lg transition"
            >
              Submit Enquiry
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default EnquirySection;