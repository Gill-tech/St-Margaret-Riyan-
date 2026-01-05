import React from 'react';
import { Baby, BookOpen, GraduationCap, Microscope, Sprout, Palette, Brain, Target } from 'lucide-react';

export function Academics() {
  const educationLevels = [
    {
      icon: Baby,
      title: 'Early Childhood Development (ECD)',
      description: 'Foundation years focused on play-based learning, socialization, and basic skills development',
      ageRange: 'Ages 3-5',
      color: 'from-pink-500 to-purple-500',
    },
    {
      icon: BookOpen,
      title: 'Competency-Based Education (CBE)',
      description: 'Primary education emphasizing practical skills, critical thinking, and hands-on learning experiences',
      ageRange: 'Ages 6-12',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: GraduationCap,
      title: 'Junior CBE',
      description: 'Junior secondary education preparing learners for advanced studies with specialized subject areas',
      ageRange: 'Ages 13-15',
      color: 'from-green-500 to-teal-500',
    },
  ];

  const curriculumFocus = [
    {
      icon: Microscope,
      title: 'STEM Education',
      description: 'Science, Technology, Engineering, and Mathematics integrated into daily learning',
      features: ['Innovation Rooms', 'Hands-on Experiments', 'Problem-Solving Activities', 'Technology Integration'],
    },
    {
      icon: Sprout,
      title: 'Agriculture',
      description: 'Practical agricultural skills and environmental awareness',
      features: ['Crop Cultivation', 'Environmental Care', 'Sustainable Practices', 'Farm-to-Table Learning'],
    },
    {
      icon: Palette,
      title: 'Creative Arts',
      description: 'Artistic expression and cultural appreciation',
      features: ['Music & Dance', 'Visual Arts', 'Drama & Performance', 'Cultural Studies'],
    },
  ];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4">Academics</h1>
          <p className="text-blue-100 max-w-2xl">
            A comprehensive, competency-based curriculum designed to prepare learners for success in the modern world
          </p>
        </div>
      </section>

      {/* Education Levels */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 mb-4">Education Levels</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From early childhood through junior secondary, we provide a seamless educational journey
            </p>
          </div>

          <div className="space-y-8">
            {educationLevels.map((level, index) => {
              const Icon = level.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="grid md:grid-cols-3 gap-0">
                    <div className={`bg-gradient-to-br ${level.color} p-8 flex flex-col items-center justify-center text-white`}>
                      <Icon size={64} className="mb-4" />
                      <div className="text-sm opacity-90">{level.ageRange}</div>
                    </div>
                    
                    <div className="md:col-span-2 p-8">
                      <h3 className="text-blue-900 mb-3">{level.title}</h3>
                      <p className="text-gray-600">{level.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curriculum Focus */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 mb-4">Curriculum Focus Areas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our integrated approach ensures balanced development across key learning domains
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {curriculumFocus.map((area, index) => {
              const Icon = area.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="text-yellow-500" size={32} />
                  </div>
                  
                  <h3 className="text-blue-900 mb-3">{area.title}</h3>
                  <p className="text-gray-600 mb-6">{area.description}</p>
                  
                  <div className="space-y-2">
                    {area.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Philosophy */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-blue-900 mb-4">Our Learning Philosophy</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We believe in educating the whole child through holistic, skills-based learning
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl p-8 text-white">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mb-4">
                  <Brain className="text-blue-900" size={24} />
                </div>
                <h3 className="mb-3">Holistic Development</h3>
                <p className="text-blue-100">
                  We nurture intellectual, emotional, social, and physical growth. Every learner receives personalized attention to develop their unique strengths and overcome challenges.
                </p>
              </div>

              <div className="bg-gradient-to-br from-yellow-500 to-yellow-400 rounded-2xl p-8">
                <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center mb-4">
                  <Target className="text-yellow-500" size={24} />
                </div>
                <h3 className="text-blue-900 mb-3">Skills-Based Learning</h3>
                <p className="text-gray-700">
                  Beyond memorization, we emphasize critical thinking, creativity, collaboration, and communication. Our learners gain practical competencies for real-world success.
                </p>
              </div>

              <div className="md:col-span-2 bg-gradient-to-r from-blue-50 to-yellow-50 rounded-2xl p-8 border-2 border-blue-200">
                <h3 className="text-blue-900 mb-4 text-center">Competency-Based Approach</h3>
                <p className="text-gray-600 text-center max-w-3xl mx-auto">
                  Our Competency-Based Education (CBE) model ensures that learners master concepts at their own pace. We focus on understanding and application rather than rote learning, preparing students to think critically and solve problems creatively in an ever-changing world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4">Experience Our Academic Excellence</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Discover how our holistic curriculum can help your child reach their full potential
          </p>
          <button className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-full hover:bg-yellow-600 transition-colors">
            Learn About Admissions
          </button>
        </div>
      </section>
    </div>
  );
}
