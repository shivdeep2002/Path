import Image from "next/image";

export default function WhyChoose() {
  return (
    <section className="py-10 md:py-16 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Why Choose PATH IAS Academy for UPSC Preparation?
          </h2>

          <p className="mt-4 text-sm md:text-base text-gray-600 leading-6 md:leading-7 max-w-4xl mx-auto">
            PATH IAS Academy offers a balanced and result-oriented UPSC
            preparation ecosystem with experienced faculty and personalized
            mentorship. Our integrated learning approach helps aspirants build
            strong conceptual clarity and achieve better results.
          </p>
        </div>

        {/* Image */}
        <div className="mt-8 md:mt-10 rounded-2xl md:rounded-3xl overflow-hidden">
          <img
            src="/images/whychoose.png"
            alt="Students"
            className="w-full h-[220px] sm:h-[320px] md:h-auto object-cover"
          />
        </div>

      </div>
    </section>
  );
}
