import React from 'react';
import { FileText, Image as ImageIcon, Users, CheckCircle, Phone, MapPin, AlertCircle } from 'lucide-react';

export function Admissions() {
  const requirements = [
    {
      icon: FileText,
      title: 'Birth Certificate',
      description: 'Original or certified copy of the child\'s birth certificate',
      mandatory: true,
    },
    {
      icon: FileText,
      title: 'Transfer/Assessment Documents',
      description: 'For students joining from another school, provide transfer documents or assessment records',
      mandatory: true,
    },
    {
      icon: Users,
      title: 'School Uniform',
      description: 'Information on uniform requirements will be provided upon enrollment',
      mandatory: true,
    },
    {
      icon: ImageIcon,
      title: 'Student Photographs',
      description: 'Passport-size photographs of the student',
      mandatory: true,
    },
  ];

  const admissionSteps = [
    {
      step: '1',
      title: 'Contact the School',
      description: 'Reach out via phone or visit us in person to express your interest',
    },
    {
      step: '2',
      title: 'Submit Documents',
      description: 'Provide all required documents for review and processing',
    },
    {
      step: '3',
      title: 'Assessment (if applicable)',
      description: 'Students transferring from another school may undergo a placement assessment',
    },
    {
      step: '4',
      title: 'Enrollment Confirmation',
      description: 'Receive confirmation and complete the enrollment process',
    },
  ];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4">Admissions</h1>
          <p className="text-blue-100 max-w-2xl">
            Join our nurturing learning community and give your child the gift of quality education
          </p>
        </div>
      </section>

      {/* Admission Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-yellow-50 to-blue-50 rounded-2xl p-8 mb-12 border-2 border-yellow-200">
              <h2 className="text-blue-900 mb-4">Welcome to St. Margaret Riyan Academy</h2>
              <p className="text-gray-600 mb-4">
                We are delighted that you are considering St. Margaret Riyan Academy for your child's education. Our admissions process is designed to be straightforward and welcoming, ensuring that every family feels supported from the very first step.
              </p>
              <p className="text-gray-600">
                We accept students throughout the year based on availability. Whether your child is just starting their educational journey in ECD or transferring to our CBE or Junior CBE programs, we are here to guide you through the process.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-900 rounded-2xl p-6 text-white">
                <Phone className="text-yellow-500 mb-3" size={32} />
                <h3 className="mb-2">Get in Touch</h3>
                <p className="text-blue-100 mb-4 text-sm">
                  Our admissions team is ready to answer your questions
                </p>
                <div className="space-y-2 text-sm">
                  <a href="tel:0725985379" className="block hover:text-yellow-500 transition-colors">
                    📞 0725 985 379
                  </a>
                  <a href="tel:0755651115" className="block hover:text-yellow-500 transition-colors">
                    📞 0755 651 115
                  </a>
                  <a href="mailto:st.margaretriyan@gmail.com" className="block hover:text-yellow-500 transition-colors">
                    ✉️ st.margaretriyan@gmail.com
                  </a>
                </div>
              </div>

              <div className="bg-yellow-500 rounded-2xl p-6">
                <MapPin className="text-blue-900 mb-3" size={32} />
                <h3 className="text-blue-900 mb-2">Visit Our Campus</h3>
                <p className="text-gray-700 mb-4 text-sm">
                  Experience our facilities and meet our team in person
                </p>
                <div className="text-sm text-gray-700">
                  <p>Siaya County, Bondo Sub-County</p>
                  <p>South West Sakwa, Amoyo</p>
                  <p>Near Otuoma Primary School</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 mb-4">Admission Requirements</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Please prepare the following documents for a smooth enrollment process
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {requirements.map((req, index) => {
              const Icon = req.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="text-yellow-500" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-blue-900">{req.title}</h4>
                        {req.mandatory && (
                          <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                            Required
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm">{req.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Missing Documents Notice */}
          <div className="max-w-5xl mx-auto mt-8">
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="text-blue-900 flex-shrink-0" size={24} />
                <div>
                  <h4 className="text-blue-900 mb-2">Missing Documents?</h4>
                  <p className="text-gray-600 text-sm">
                    If you are unable to provide any of the required documents, please contact our admissions office. We are here to help you navigate the process and find solutions. Our goal is to ensure that no child is denied access to quality education due to documentation challenges.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 mb-4">Admission Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Follow these simple steps to enroll your child at St. Margaret Riyan Academy
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Connecting Line */}
              <div className="hidden md:block absolute left-8 top-8 bottom-8 w-0.5 bg-blue-200"></div>

              <div className="space-y-8">
                {admissionSteps.map((item, index) => (
                  <div key={index} className="relative">
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center text-white z-10 relative">
                        <span className="text-2xl">{item.step}</span>
                      </div>
                      <div className="flex-1 bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                        <h3 className="text-blue-900 mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-8 text-white text-center">
              <CheckCircle className="mx-auto mb-4 text-yellow-500" size={48} />
              <h3 className="mb-3">Enrollment Complete!</h3>
              <p className="text-blue-100 max-w-2xl mx-auto">
                Once all steps are completed, your child becomes part of the St. Margaret Riyan Academy family. We look forward to partnering with you in nurturing your child's potential.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-blue-900 mb-4">Ready to Enroll Your Child?</h2>
          <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
            Take the first step today. Contact us to schedule a visit or begin the enrollment process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0725985379"
              className="bg-blue-900 text-white px-8 py-3 rounded-full hover:bg-blue-800 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Call Us Now
            </a>
            <a
              href="mailto:st.margaretriyan@gmail.com"
              className="bg-white text-blue-900 px-8 py-3 rounded-full hover:bg-gray-50 transition-colors"
            >
              Send an Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
