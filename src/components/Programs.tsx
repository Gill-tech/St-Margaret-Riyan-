import React from 'react';
import { Trophy, Music, MessageSquare, Flag, BookOpen, Sprout, Palette, Microscope } from 'lucide-react';

export function Programs() {
  const academicPrograms = [
    {
      icon: BookOpen,
      title: 'Competency-Based Education (CBE)',
      description: 'Our primary education program emphasizes practical skills, critical thinking, and hands-on learning experiences aligned with Kenya\'s CBC framework.',
      features: ['Skill-based learning', 'Continuous assessment', 'Learner-centered approach', 'Real-world application'],
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Microscope,
      title: 'STEM Program',
      description: 'Integrated Science, Technology, Engineering, and Mathematics curriculum with dedicated innovation rooms for experiments and projects.',
      features: ['Innovation labs', 'Hands-on experiments', 'Problem-solving focus', 'Technology integration'],
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: Sprout,
      title: 'Agriculture & Environmental Studies',
      description: 'Practical agricultural skills and environmental awareness through farm-to-table learning and sustainable practices.',
      features: ['Crop cultivation', 'Environmental care', 'Sustainable practices', 'Practical farming'],
      color: 'from-emerald-500 to-green-600',
    },
    {
      icon: Palette,
      title: 'Creative Arts',
      description: 'Comprehensive arts program including visual arts, drama, and cultural studies to nurture creativity and self-expression.',
      features: ['Visual arts', 'Drama & performance', 'Cultural appreciation', 'Creative expression'],
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const coCurricularPrograms = [
    {
      icon: Trophy,
      title: 'Sports & Athletics',
      description: 'Comprehensive sports program building fitness, teamwork, and competitive spirit through various athletic activities.',
      achievements: 'Multiple athletic excellence certificates awarded to our students',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Music,
      title: 'Music & Performing Arts',
      description: 'Instrumental training, choir, and music appreciation program to develop artistic talents and cultural awareness.',
      achievements: 'Regular performances and cultural showcases',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: MessageSquare,
      title: 'Debates & Public Speaking',
      description: 'Structured debate competitions and public speaking training to develop critical thinking and communication skills.',
      achievements: 'Participation in regional debate competitions',
      color: 'from-blue-600 to-indigo-600',
    },
    {
      icon: Flag,
      title: 'Scouting Program',
      description: 'Character building, outdoor skills, and community service through our award-winning scouting program.',
      achievements: 'County-level scouting trophy winner 2024',
      color: 'from-yellow-600 to-orange-600',
    },
  ];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4">Our Programs</h1>
          <p className="text-blue-100 max-w-2xl">
            Comprehensive academic and co-curricular programs designed to develop well-rounded, future-ready learners
          </p>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 mb-4">Academic Programs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Rigorous academic programs that prepare learners for success in the modern world
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {academicPrograms.map((program, index) => {
              const Icon = program.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border-2 border-gray-100 hover:border-blue-200 p-8 transition-all hover:shadow-lg"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${program.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <Icon className="text-white" size={32} />
                  </div>
                  
                  <h3 className="text-blue-900 mb-3">{program.title}</h3>
                  <p className="text-gray-600 mb-6">{program.description}</p>
                  
                  <div className="space-y-2">
                    <h4 className="text-blue-900 text-sm mb-3">Program Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {program.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full flex-shrink-0"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Co-Curricular Programs */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 mb-4">Co-Curricular Programs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Beyond academics, we offer diverse programs that develop character, leadership, and life skills
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {coCurricularPrograms.map((program, index) => {
              const Icon = program.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${program.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className="text-white" size={32} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-blue-900 mb-2">{program.title}</h3>
                      <p className="text-gray-600">{program.description}</p>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-yellow-50 to-blue-50 rounded-xl p-4 border-l-4 border-yellow-500">
                    <p className="text-sm text-gray-700">
                      <span className="text-blue-900">🏆 Achievement:</span> {program.achievements}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Program Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-blue-900 mb-4">Why Our Programs Stand Out</h2>
              <p className="text-gray-600">
                Our integrated approach ensures balanced development across all areas
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🎯</span>
                </div>
                <h4 className="text-blue-900 mb-2">Balanced Curriculum</h4>
                <p className="text-gray-600 text-sm">
                  Academic excellence combined with character development and practical skills
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">👨‍🏫</span>
                </div>
                <h4 className="text-blue-900 mb-2">Expert Guidance</h4>
                <p className="text-gray-600 text-sm">
                  Dedicated teachers and coaches committed to every learner's success
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🌟</span>
                </div>
                <h4 className="text-blue-900 mb-2">Proven Results</h4>
                <p className="text-gray-600 text-sm">
                  County-level achievements and consistent academic performance
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4">Join Our Programs</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Give your child the opportunity to excel in academics and discover their talents through our comprehensive programs
          </p>
          <button className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-full hover:bg-yellow-600 transition-colors">
            Learn About Admissions
          </button>
        </div>
      </section>
    </div>
  );
}
