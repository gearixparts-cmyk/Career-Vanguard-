import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: "BCS Marathon Course",
    price: "5000 BDT",
    description: "A comprehensive course covering all subjects for the BCS preliminary and written exams. Intensive care and regular model tests included.",
    features: ["Full Syllabus Coverage", "Weekly Model Tests", "Lecture Sheets", "Solve Classes"],
  },
  {
    id: 2,
    title: "Advanced Pharmaceutical Career Preparation",
    price: "3000 BDT",
    description: "Specialized guidance for pharmacy graduates aiming for top positions in the pharmaceutical industry and government regulatory bodies.",
    features: ["Industry Insights", "Interview Preparation", "Technical Knowledge", "CV Writing"],
  },
  {
    id: 3,
    title: "Strategic Career Direction Program",
    price: "1000 BDT",
    description: "One-on-one mentorship and career counseling to help you choose the right path and build a roadmap for your future.",
    features: ["Personalized Roadmap", "Career Counseling", "Motivation Sessions", "Q&A"],
  }
];

export default function Courses() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Our Premium Courses</h1>
        <p className="text-lg text-gray-600">Choose the right program to accelerate your career journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow flex flex-col border border-gray-100">
            <div className="p-6 flex-grow">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
              <p className="text-3xl font-bold text-blue-600 mb-4">{course.price}</p>
              <p className="text-gray-600 mb-6">{course.description}</p>
              <ul className="space-y-2 mb-6">
                {course.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-100">
              <Link 
                to="/enroll" 
                className="block w-full text-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Enroll Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
