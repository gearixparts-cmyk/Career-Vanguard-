import { useState, FormEvent, ChangeEvent } from 'react';
import { Send, Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      alert('Please fill in all fields.');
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
Message: ${formData.message}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/8801642775100?text=${encodedMessage}`;

    // Redirect
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600">Have questions? We're here to help.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="bg-blue-900 text-white rounded-2xl p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
          <p className="text-blue-100 mb-8">
            Fill out the form and we will get back to you as soon as possible via WhatsApp.
          </p>

          <div className="space-y-6">
            <div className="flex items-start">
              <Phone className="h-6 w-6 mr-4 text-blue-400 mt-1" />
              <div>
                <p className="font-medium">Phone / WhatsApp</p>
                <p className="text-blue-200">+880 1642-775100</p>
              </div>
            </div>
            <div className="flex items-start">
              <Mail className="h-6 w-6 mr-4 text-blue-400 mt-1" />
              <div>
                <p className="font-medium">Email</p>
                <p className="text-blue-200">payar.hossain95@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start">
              <MapPin className="h-6 w-6 mr-4 text-blue-400 mt-1" />
              <div>
                <p className="font-medium">Location</p>
                <p className="text-blue-200">Chittagong, Bangladesh</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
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
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                placeholder="01XXXXXXXXX"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Send Message
              <Send className="ml-2 h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
