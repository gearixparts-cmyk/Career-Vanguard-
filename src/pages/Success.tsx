export default function Success() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Success Stories</h1>
        <p className="text-lg text-gray-600">Hear from our students who have achieved their dreams.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Placeholder Success Stories */}
        {[1, 2, 3].map((item) => (
          <div key={item} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold">
                S{item}
              </div>
              <div className="ml-4">
                <h3 className="font-bold text-gray-900">Successful Student {item}</h3>
                <p className="text-sm text-gray-500">Recommended for BCS Cadre</p>
              </div>
            </div>
            <p className="text-gray-600 italic">
              "Career Vanguard provided me with the exact roadmap I needed. The mentorship was invaluable and the materials were top-notch. Highly recommended!"
            </p>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center bg-blue-50 rounded-xl p-8">
        <h3 className="text-xl font-bold text-blue-900 mb-2">Ready to write your own success story?</h3>
        <a href="/enroll" className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
          Join Us Today
        </a>
      </div>
    </div>
  );
}
