import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Building2, Users as UsersIcon, Play, Lightbulb, Trophy, Music, MessageSquare, Flag } from 'lucide-react';

export function Facilities() {
  const facilities = [
    {
      icon: Building2,
      title: 'Modern Classrooms',
      description: 'Well-equipped, spacious classrooms designed for interactive and engaging learning experiences',
      image: 'https://images.unsplash.com/photo-1698827624538-02ee6364cbd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0d28lMjBhZnJpY2FuJTIwY2hpbGRyZW4lMjBjbGFzc3Jvb20lMjBsZWFybmluZ3xlbnwxfHx8fDE3Njc2MDIwMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      icon: UsersIcon,
      title: 'Staffroom',
      description: 'Dedicated space for teachers to collaborate, plan lessons, and support each other',
      image: 'https://images.unsplash.com/photo-1742996111692-2d924f12a058?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdGVhY2hlcnMlMjBzdGFmZnJvb20lMjBtZWV0aW5nfGVufDF8fHx8MTc2NzYwMjAxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      icon: Play,
      title: 'Playground',
      description: 'Safe, open playground for physical activities, sports, and recreation',
      image: 'https://images.unsplash.com/photo-1627163637799-07917fcfbf3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYmxhY2slMjBjaGlsZCUyMHBsYXlncm91bmR8ZW58MXx8fHwxNzY3NjAyMDEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      icon: Lightbulb,
      title: 'Innovation Rooms',
      description: 'State-of-the-art spaces for STEM learning, experiments, and creative projects',
      image: 'https://images.unsplash.com/photo-1605781645799-c9c7d820b4ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHNjaWVuY2UlMjBsYWJvcmF0b3J5fGVufDF8fHx8MTc2NzYwMDAwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  const activities = [
    {
      icon: Trophy,
      title: 'Sports',
      description: 'Athletics, football, netball, and various physical education activities to build fitness and teamwork',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Music,
      title: 'Music',
      description: 'Instrumental training, choir, and music appreciation to nurture artistic talents',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: MessageSquare,
      title: 'Debates',
      description: 'Critical thinking and public speaking development through structured debate competitions',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Flag,
      title: 'Scouting',
      description: 'Character building, outdoor skills, and community service through the scouting program',
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4">Facilities & Co-Curricular</h1>
          <p className="text-blue-100 max-w-2xl">
            Discover our modern facilities and vibrant co-curricular programs that enrich the learning experience
          </p>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 mb-4">Our Facilities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Well-maintained spaces designed to support learning, collaboration, and growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center">
                        <Icon className="text-blue-900" size={24} />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-blue-900 mb-2">{facility.title}</h3>
                    <p className="text-gray-600">{facility.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Co-Curricular Activities */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 mb-4">Co-Curricular Activities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Beyond the classroom, we offer diverse activities to develop well-rounded learners
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {activities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${activity.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className="text-white" size={32} />
                    </div>
                    <div>
                      <h3 className="text-blue-900 mb-2">{activity.title}</h3>
                      <p className="text-gray-600">{activity.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Achievements Highlight */}
          <div className="mt-12 bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-8 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <Trophy className="mx-auto mb-4 text-yellow-500" size={48} />
              <h3 className="mb-4">Recent Achievements</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-yellow-500 mb-2">🏆 Scouting Excellence</div>
                  <p className="text-blue-100 text-sm">
                    Our scouting team represented the school at county-level competitions and proudly won a trophy
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-yellow-500 mb-2">🏃 Athletic Recognition</div>
                  <p className="text-blue-100 text-sm">
                    Multiple students awarded running certificates for exceptional athletic participation and performance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of Co-Curricular */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-blue-900 mb-4">Why Co-Curricular Matters</h2>
              <p className="text-gray-600">
                Our co-curricular programs are integral to holistic education
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤝</span>
                </div>
                <h4 className="text-blue-900 mb-2">Teamwork</h4>
                <p className="text-gray-600 text-sm">
                  Building collaboration and social skills through group activities
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💪</span>
                </div>
                <h4 className="text-blue-900 mb-2">Confidence</h4>
                <p className="text-gray-600 text-sm">
                  Developing self-esteem through achievement and participation
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h4 className="text-blue-900 mb-2">Life Skills</h4>
                <p className="text-gray-600 text-sm">
                  Learning discipline, leadership, and time management
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}