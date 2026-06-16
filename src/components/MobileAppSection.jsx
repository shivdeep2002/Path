import Image from "next/image";
import { AiOutlineApple } from "react-icons/ai";
import { PiGooglePlayLogoLight } from "react-icons/pi";




export default function MobileAppSection() {
  return (
    <section
      className="bg-[#f5f5f5] py-12 sm:py-16 lg:py-24"
      aria-labelledby="mobile-app-heading"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="max-w-xl">
            <h2
              id="mobile-app-heading"
              className="text-3xl font-bold text-black sm:text-4xl lg:text-5xl"
            >
              Get Mobile App
            </h2>

            <p className="mt-5 text-base leading-relaxed text-gray-700 sm:text-lg">
              Access live classes, recorded lectures, study materials, mock
              tests, current affairs, and performance analytics — all from your
              mobile device anytime, anywhere.
            </p>

            <div className="mt-10">
              <p className="mb-5 text-lg font-medium text-gray-600">
                Download App From
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                {/* Google Play */}
                <a
                  href="#"
                  aria-label="Download from Google Play Store"
                  className="flex items-center gap-3 rounded-xl bg-[#1d1d1f] px-5 py-3 text-white transition duration-300 hover:scale-105 hover:opacity-90"
                >
                  <PiGooglePlayLogoLight size={30} />

                  <div>
                    <p className="text-xs">Get it on</p>
                    <p className="text-lg font-semibold">Google Play</p>
                  </div>
                </a>

                {/* App Store */}
                <a
                  href="#"
                  aria-label="Download from Apple App Store"
                  className="flex items-center gap-3 rounded-xl bg-[#1d1d1f] px-5 py-3 text-white transition duration-300 hover:scale-105 hover:opacity-90"
                >
                  <AiOutlineApple size={30} />

                  <div>
                    <p className="text-xs">Download on the</p>
                    <p className="text-lg font-semibold">App Store</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/get_mobile_image.png"
              alt="QATI mobile learning application screenshot"
              width={1000}
              height={1000}
              priority
              quality={90}
              sizes="(max-width: 768px) 100vw,
                 (max-width: 1024px) 70vw,
                 45vw"
              className="h-auto w-full max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
