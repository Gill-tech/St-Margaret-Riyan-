import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BookOpen, Users, Award, Lightbulb, Heart, ArrowRight } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const highlights = [
    {
      icon: BookOpen,
      title: 'ECD to Junior CBE',
      description: 'Comprehensive education from early childhood to junior secondary',
    },
    {
      icon: Lightbulb,
      title: 'STEM-Focused',
      description: 'Innovation and technology-driven learning approach',
    },
    {
      icon: Heart,
      title: 'Holistic Development',
      description: 'Nurturing every learner\'s potential with care',
    },
  ];

  const achievements = [
    { title: 'County-Level Scouting Trophy', year: '2024' },
    { title: 'Athletic Excellence Certificates', year: '2024' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1521493959102-bdd6677fdd81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGFmcmljYW4lMjBzY2hvb2wlMjBjaGlsZHJlbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc2NzYwMDAwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Happy students learning"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Decorative Ribbon */}
        <div className="absolute top-20 -right-12 w-64 h-32 bg-yellow-500 transform rotate-12 opacity-20"></div>
        <div className="absolute bottom-20 -left-12 w-48 h-24 bg-yellow-400 transform -rotate-12 opacity-20"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            {/* Ribbon Badge */}
            <div className="inline-block mb-6">
              <div className="bg-yellow-500 text-blue-900 px-6 py-2 rounded-full relative">
                <span className="relative z-10">Since 2017</span>
                <div className="absolute -left-2 top-0 bottom-0 w-4 bg-yellow-600 rounded-l-full"></div>
                <div className="absolute -right-2 top-0 bottom-0 w-4 bg-yellow-600 rounded-r-full"></div>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
              Where Every Child's
              <span className="block text-yellow-400">Potential Shines Bright</span>
            </h1>

            <p className="text-xl mb-8 text-blue-100">
              Welcome to St. Margaret Riyan Academy — a nurturing environment where children are guided, molded, and prepared to thrive in a modern world.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate('about')}
                className="bg-white text-blue-900 px-8 py-3 rounded-full hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
              >
                Explore Our School
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => onNavigate('admissions')}
                className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-full hover:bg-yellow-600 transition-colors"
              >
                Admissions
              </button>
            </div>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* School Highlights */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="text-center p-8 rounded-2xl bg-blue-50 hover:bg-blue-100 transition-colors"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-500 rounded-full mb-4">
                    <Icon className="text-blue-900" size={32} />
                  </div>
                  <h3 className="text-blue-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision, Mission, Motto */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center mb-4">
                <Lightbulb className="text-yellow-500" size={24} />
              </div>
              <h3 className="text-blue-900 mb-3">Vision</h3>
              <p className="text-gray-600">To provide holistic education to learners in society.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center mb-4">
                <Heart className="text-yellow-500" size={24} />
              </div>
              <h3 className="text-blue-900 mb-3">Mission</h3>
              <p className="text-gray-600">To nurture every learner's potential.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center mb-4">
                <Award className="text-yellow-500" size={24} />
              </div>
              <h3 className="text-blue-900 mb-3">Motto</h3>
              <p className="text-gray-600">Education is Light</p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 mb-4">Our Achievements</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Celebrating excellence and dedication across academics and co-curricular activities
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-gradient-to-br from-yellow-50 to-blue-50 p-6 rounded-xl border-2 border-yellow-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="text-blue-900" size={24} />
                  </div>
                  <div>
                    <h4 className="text-blue-900 mb-1">{achievement.title}</h4>
                    <p className="text-gray-600 text-sm">{achievement.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4">Ready to Join Our Community?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Discover a nurturing environment where your child can grow, learn, and excel. We welcome you to be part of our family.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-full hover:bg-yellow-600 transition-colors"
            >
              Visit Us Today
            </button>
            <button
              onClick={() => onNavigate('admissions')}
              className="bg-white text-blue-900 px-8 py-3 rounded-full hover:bg-blue-50 transition-colors"
            >
              Learn About Admissions
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-white mb-4">St. Margaret Riyan Academy</h4>
              <p className="text-sm">
                Siaya County, Bondo Sub-County<br />
                South West Sakwa, Amoyo<br />
                Near Otuoma Primary School
              </p>
            </div>

            <div>
              <h4 className="text-white mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <button onClick={() => onNavigate('about')} className="block hover:text-yellow-500 transition-colors">About Us</button>
                <button onClick={() => onNavigate('academics')} className="block hover:text-yellow-500 transition-colors">Academics</button>
                <button onClick={() => onNavigate('programs')} className="block hover:text-yellow-500 transition-colors">Programs</button>
                <button onClick={() => onNavigate('admissions')} className="block hover:text-yellow-500 transition-colors">Admissions</button>
                <button onClick={() => onNavigate('contact')} className="block hover:text-yellow-500 transition-colors">Contact</button>
              </div>
            </div>

            <div>
              <h4 className="text-white mb-4">Contact Info</h4>
              <div className="space-y-2 text-sm">
                <p>Phone: 0725 985 379</p>
                <p>Phone: 0755 651 115</p>
                <p>Email: st.margaretriyan@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 St. Margaret Riyan Academy. All rights reserved.</p>
            <p className="text-yellow-500 mt-2">Education is Light</p>
          </div>
        </div>
      </footer>
    </div>
  );
}