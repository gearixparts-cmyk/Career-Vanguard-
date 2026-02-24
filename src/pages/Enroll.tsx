import { useState, FormEvent, ChangeEvent } from 'react';
import { CreditCard, CheckCircle } from 'lucide-react';

export default function Enroll() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    paymentMethod: '',
    transactionId: '',
    message: ''
  });

  const courses = [
    "BCS Marathon Course (5000 BDT)",
    "Advanced Pharmaceutical Career Preparation (3000 BDT)",
    "Strategic Career Direction Program (1000 BDT)"
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.phone || !formData.email || !formData.course || !formData.paymentMethod || !formData.transactionId) {
      alert('Please fill in all required fields.');
      return;
    }

    if (!formData.email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    if (formData.phone.length < 11) {
      alert('Phone number must be at least 11 digits.');
      return;
    }

    // WhatsApp Message Generation
    const message = `Full Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Course Name: ${formData.course}
Payment Method: ${formData.paymentMethod}
Transaction ID: ${formData.transactionId}
Message: ${formData.message || 'N/A'}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/8801642775100?text=${encodedMessage}`;

    // Redirect
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Enroll Now</h1>
        <p className="text-lg text-gray-600">Secure your spot in our premium courses.</p>
      </div>

      {/* Payment Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8 shadow-sm">
        <div className="flex items-start">
          <CreditCard className="h-6 w-6 text-blue-600 mr-3 mt-1" />
          <div>
            <h3 className="text-lg font-bold text-blue-900 mb-2">Payment Instructions</h3>
            <p className="text-gray-700 mb-2">Please send the course fee to one of the following numbers:</p>
            <div className="bg-white p-4 rounded-md border border-blue-100 inline-block w-full sm:w-auto">
              <p className="font-mono text-lg font-semibold text-pink-600">bKash: 01642775100</p>
              <p className="font-mono text-lg font-semibold text-orange-600">Nagad: 01642775100</p>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              <span className="font-semibold">Note:</span> After payment, please enter the Transaction ID in the form below.
            </p>
          </div>
        </div>
      </div>

      {/* Enrollment Form */}
      <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="01XXXXXXXXX"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="course" className="block text-sm font-medium text-gray-700 mb-1">Select Course *</label>
            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
            >
              <option value="">-- Select a Course --</option>
              {courses.map((course, index) => (
                <option key={index} value={course}>{course}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="paymentMethod" className="block text-sm font-medium text-gray-700 mb-1">Payment Method *</label>
              <select
                id="paymentMethod"
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                <option value="">-- Select Method --</option>
                <option value="bKash">bKash</option>
                <option value="Nagad">Nagad</option>
              </select>
            </div>
            <div>
              <label htmlFor="transactionId" className="block text-sm font-medium text-gray-700 mb-1">Transaction ID *</label>
              <input
                type="text"
                id="transactionId"
                name="transactionId"
                value={formData.transactionId}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="e.g. 8JHS72..."
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Any additional information..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Complete Enrollment
            <CheckCircle className="ml-2 h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
