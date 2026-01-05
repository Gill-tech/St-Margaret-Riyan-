import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, MapPin, Users, Target, Heart, Lightbulb } from 'lucide-react';

export function About() {
  const leadership = [
    { role: 'Head Teacher', icon: Users },
    { role: 'Deputy Head Teacher', icon: Users },
    { role: 'Senior Teacher', icon: Users },
  ];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4">About the Academy</h1>
          <p className="text-blue-100 max-w-2xl">
            Building a foundation of excellence, nurturing potential, and creating future leaders since 2017
          </p>
        </div>
      </section>

      {/* School Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-blue-900 mb-6">School Overview & History</h2>
              <div className="space-y-6 text-gray-600">
                <p>
                  St. Margaret Riyan Academy was established in 2017 with a clear vision: to provide holistic education to learners in our community and beyond. Located in the heart of Siaya County, Bondo Sub-County, we serve the South West Sakwa area in Amoyo, near Otuoma Primary School.
                </p>
                <p>
                  As a private, integrated STEM-focused academy, we have grown to serve approximately 350 students, offering comprehensive education from Early Childhood Development (ECD) through Competency-Based Education (CBE) to Junior CBE levels.
                </p>
                <p>
                  Our commitment to excellence is reflected not only in our academic programs but also in our vibrant co-curricular activities, modern facilities, and dedicated teaching staff who work tirelessly to nurture every learner's potential.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Calendar className="text-blue-900" size={20} />
                    </div>
                    <div>
                      <div className="text-blue-900">Established</div>
                      <div className="text-sm">2017</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-blue-900" size={20} />
                    </div>
                    <div>
                      <div className="text-blue-900">Location</div>
                      <div className="text-sm">Siaya County, Bondo</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="text-blue-900" size={20} />
                    </div>
                    <div>
                      <div className="text-blue-900">Students</div>
                      <div className="text-sm">Approx. 350</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Target className="text-blue-900" size={20} />
                    </div>
                    <div>
                      <div className="text-blue-900">Focus</div>
                      <div className="text-sm">STEM & Holistic Education</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1666281238998-59842bf7e10c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc2Nob29sJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc2NzYwMDAwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="School classroom"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-yellow-500 rounded-full -z-10"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-200 rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Motto - Detailed */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 mb-4">Our Guiding Principles</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The values and aspirations that drive everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl flex items-center justify-center mb-6">
                <Lightbulb className="text-yellow-500" size={32} />
              </div>
              <h3 className="text-blue-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 mb-6">
                To provide holistic education to learners in society.
              </p>
              <p className="text-sm text-gray-500">
                We envision a community where every child has access to quality education that develops their mind, body, and character.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl flex items-center justify-center mb-6">
                <Heart className="text-yellow-500" size={32} />
              </div>
              <h3 className="text-blue-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 mb-6">
                To nurture every learner's potential.
              </p>
              <p className="text-sm text-gray-500">
                We are committed to creating a supportive environment where each student can discover and develop their unique talents and abilities.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-400 rounded-2xl flex items-center justify-center mb-6">
                <Lightbulb className="text-blue-900" size={32} />
              </div>
              <h3 className="text-blue-900 mb-4">Our Motto</h3>
              <p className="text-gray-600 mb-6">
                Education is Light
              </p>
              <p className="text-sm text-gray-500">
                Education illuminates the path to success, wisdom, and a brighter future for every child and our entire community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Message from the Head Teacher */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-8 lg:p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500 rounded-full -translate-y-1/2 translate-x-1/2 opacity-10"></div>
              
              <div className="relative z-10">
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-yellow-500">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1668752515680-075bf648d8fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdGVhY2hlciUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2NzYwMDAwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt="Head Teacher"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="mb-4">
                      <h3 className="mb-2">Message from the Head Teacher</h3>
                      <div className="text-yellow-500 text-sm">Leadership</div>
                    </div>

                    <div className="relative">
                      <div className="text-yellow-500 text-6xl absolute -top-4 -left-2 opacity-50">"</div>
                      <p className="text-lg text-blue-100 pl-8 mb-6">
                        You are welcome to St. Margaret Riyan Academy. Feel free to be part of a nurturing environment where children are guided, molded, and prepared to thrive in a modern world.
                      </p>
                      <p className="text-blue-200">
                        We are dedicated to providing an education that goes beyond textbooks — one that builds character, instills values, and prepares our learners for the challenges and opportunities of tomorrow. Together with our committed staff and supportive community, we create an atmosphere where every child can flourish.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Overview */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 mb-4">Leadership Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experienced and dedicated professionals leading our academic excellence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {leadership.map((leader, index) => {
              const Icon = leader.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow"
                >
                  <div className="w-20 h-20 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-yellow-500" size={32} />
                  </div>
                  <h4 className="text-blue-900">{leader.role}</h4>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What Makes Us Special */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 mb-4">What Makes Us Special</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover the unique qualities that set St. Margaret Riyan Academy apart
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border-2 border-blue-100 hover:border-blue-300 transition-colors">
              <div className="w-14 h-14 bg-blue-900 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-blue-900 mb-3">STEM-Focused Education</h3>
              <p className="text-gray-600">
                As a STEM-focused academy, we integrate Science, Technology, Engineering, and Mathematics into our daily curriculum, preparing learners for future careers.
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-2xl border-2 border-yellow-100 hover:border-yellow-300 transition-colors">
              <div className="w-14 h-14 bg-yellow-500 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="text-blue-900 mb-3">Small Class Sizes</h3>
              <p className="text-gray-600">
                With approximately 350 students, we maintain manageable class sizes that allow teachers to provide personalized attention to each learner.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border-2 border-green-100 hover:border-green-300 transition-colors">
              <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-blue-900 mb-3">Holistic Approach</h3>
              <p className="text-gray-600">
                We balance academics with agriculture, creative arts, sports, and character development to nurture the whole child.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl border-2 border-purple-100 hover:border-purple-300 transition-colors">
              <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="text-blue-900 mb-3">Proven Excellence</h3>
              <p className="text-gray-600">
                Our students consistently achieve recognition in county-level competitions, from scouting championships to athletic awards.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl border-2 border-orange-100 hover:border-orange-300 transition-colors">
              <div className="w-14 h-14 bg-orange-600 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">💡</span>
              </div>
              <h3 className="text-blue-900 mb-3">Innovation Rooms</h3>
              <p className="text-gray-600">
                State-of-the-art innovation spaces equipped for hands-on learning, experiments, and creative problem-solving.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl border-2 border-pink-100 hover:border-pink-300 transition-colors">
              <div className="w-14 h-14 bg-pink-600 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">❤️</span>
              </div>
              <h3 className="text-blue-900 mb-3">Nurturing Environment</h3>
              <p className="text-gray-600">
                Our dedicated staff creates a warm, supportive atmosphere where every child feels valued, safe, and encouraged to thrive.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}