import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, Clock, CheckCircle } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send data to a server
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      }, 3000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4">Contact Us</h1>
          <p className="text-blue-100 max-w-2xl">
            Get in touch with us. We're here to answer your questions and welcome you to our school community.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-blue-900 mb-6">Get in Touch</h2>
              <p className="text-gray-600 mb-8">
                We welcome your inquiries and look forward to hearing from you. Whether you're a prospective parent, current family member, or community partner, we're here to help.
              </p>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="text-yellow-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-blue-900 mb-2">Phone Numbers</h4>
                    <div className="space-y-1">
                      <a
                        href="tel:0725985379"
                        className="block text-gray-600 hover:text-blue-900 transition-colors"
                      >
                        0725 985 379
                      </a>
                      <a
                        href="tel:0755651115"
                        className="block text-gray-600 hover:text-blue-900 transition-colors"
                      >
                        0755 651 115
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="text-yellow-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-blue-900 mb-2">Email Address</h4>
                    <a
                      href="mailto:st.margaretriyan@gmail.com"
                      className="text-gray-600 hover:text-blue-900 transition-colors"
                    >
                      st.margaretriyan@gmail.com
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-yellow-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-blue-900 mb-2">Physical Location</h4>
                    <p className="text-gray-600">
                      Siaya County, Bondo Sub-County<br />
                      South West Sakwa, Amoyo<br />
                      Near Otuoma Primary School
                    </p>
                  </div>
                </div>

                {/* Postal Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="text-yellow-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-blue-900 mb-2">Postal Address</h4>
                    <p className="text-gray-600">
                      P.O. Box 175 – 40601<br />
                      Bondo, Kenya
                    </p>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="text-yellow-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-blue-900 mb-2">Office Hours</h4>
                    <p className="text-gray-600">
                      Monday - Friday: 8:00 AM - 4:00 PM<br />
                      Saturday: 9:00 AM - 12:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-gradient-to-br from-blue-50 to-yellow-50 rounded-2xl p-8 border-2 border-blue-100">
                <h3 className="text-blue-900 mb-6">Send Us a Message</h3>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="mx-auto mb-4 text-green-600" size={64} />
                    <h4 className="text-blue-900 mb-2">Message Sent!</h4>
                    <p className="text-gray-600">
                      Thank you for contacting us. We'll get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        placeholder="0700 000 000"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-gray-700 mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      >
                        <option value="">Select a subject</option>
                        <option value="admissions">Admissions Inquiry</option>
                        <option value="general">General Information</option>
                        <option value="visit">Schedule a Visit</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                        placeholder="Tell us how we can help you..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={20} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-blue-900 mb-4">Visit Our Campus</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We welcome you to visit St. Margaret Riyan Academy and experience our facilities firsthand
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-blue-200 to-blue-100 flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="mx-auto mb-4 text-blue-900" size={48} />
                <h3 className="text-blue-900 mb-2">Location Map</h3>
                <p className="text-gray-600 mb-4">
                  Siaya County, Bondo Sub-County<br />
                  South West Sakwa, Amoyo
                </p>
                <p className="text-sm text-gray-500">
                  For detailed directions, please contact us directly
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4">Ready to Join Our Community?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            We look forward to partnering with you in your child's educational journey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0725985379"
              className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-full hover:bg-yellow-600 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Call Us Now
            </a>
            <a
              href="mailto:st.margaretriyan@gmail.com"
              className="bg-white text-blue-900 px-8 py-3 rounded-full hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Mail size={20} />
              Send Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}