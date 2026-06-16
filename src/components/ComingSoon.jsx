// components/ComingSoon.jsx

export default function ComingSoon() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Coming Soon
        </h1>

        <p className="text-gray-600 text-lg mb-6">
          We are working hard to bring something amazing.
        </p>

        <div className="inline-block px-6 py-3 bg-green-500 text-white rounded-lg font-medium">
          Stay Tuned 🚀
        </div>
      </div>
    </div>
  );
}