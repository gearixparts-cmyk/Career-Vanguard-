import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="z-10"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 leading-tight mb-6">
                Your Trusted Guide For <span className="text-blue-600">BCS & Government</span> Job Success
              </h1>
              
              <div className="mb-8 text-gray-700 space-y-2 text-lg">
                <p className="font-semibold text-xl text-gray-900">Payar Hossain Sajib</p>
                <p>BCS Administration (Recommended) – 45th</p>
                <p>Assistant Manager, Biman Bangladesh Airlines Ltd.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/enroll" 
                  className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:text-lg transition-transform hover:scale-105 shadow-lg"
                >
                  Enroll Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link 
                  to="/contact" 
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-blue-600 text-base font-medium rounded-md text-blue-600 bg-transparent hover:bg-blue-50 md:text-lg transition-transform hover:scale-105"
                >
                  Contact Us
                  <MessageCircle className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="https://ibb.co.com/5XFMGfTp" 
                  alt="Payar Hossain Sajib" 
                  className="w-full h-auto object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://via.placeholder.com/600x800?text=Payar+Hossain+Sajib";
                  }}
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-100 rounded-full -z-10 opacity-50 blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-200 rounded-full -z-10 opacity-50 blur-xl"></div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Features/Highlights Section (Optional but good for a home page) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Why Choose Career Vanguard?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 font-bold text-xl">1</div>
              <h3 className="text-xl font-semibold mb-2">Expert Guidance</h3>
              <p className="text-gray-600">Learn directly from BCS Administration cadre and industry experts.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 font-bold text-xl">2</div>
              <h3 className="text-xl font-semibold mb-2">Proven Strategy</h3>
              <p className="text-gray-600">Strategic preparation methods that have helped hundreds succeed.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 font-bold text-xl">3</div>
              <h3 className="text-xl font-semibold mb-2">Comprehensive Material</h3>
              <p className="text-gray-600">Get access to exclusive notes, exams, and lecture sheets.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
