import React from 'react';
import { Award, Users, Globe, Heart, Shield, Sparkles } from 'lucide-react';

export default function AboutUs() {
  const stats = [
    { number: '50+', label: 'Years of Excellence' },
    { number: '1M+', label: 'Happy Guests' },
    { number: '25', label: 'Global Locations' },
    { number: '99%', label: 'Satisfaction Rate' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Exceptional Service',
      description: 'We go above and beyond to ensure every guest feels valued and cared for throughout their stay.',
    },
    {
      icon: Shield,
      title: 'Trust & Safety',
      description: 'Your safety and security are our top priorities, with comprehensive health protocols and security measures.',
    },
    {
      icon: Sparkles,
      title: 'Luxury Experience',
      description: 'From premium amenities to personalized service, we create unforgettable moments of luxury.',
    },
    {
      icon: Globe,
      title: 'Global Standards',
      description: 'Consistent world-class quality and service standards across all our international properties.',
    },
  ];

  const team = [
    {
      name: 'Sarah Mitchell',
      role: 'General Manager',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
      bio: '15 years in hospitality management with a passion for creating exceptional guest experiences.',
    },
    {
      name: 'James Rodriguez',
      role: 'Head of Operations',
      image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg',
      bio: 'Operations expert ensuring smooth daily functions and maintaining our high service standards.',
    },
    {
      name: 'Emily Chen',
      role: 'Guest Experience Director',
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg',
      bio: 'Dedicated to personalizing every guest interaction and exceeding expectations.',
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg)'
          }}
        ></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Our Story of
            <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Excellence
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed">
            For over five decades, LuxeStay has been synonymous with luxury, comfort, and unparalleled hospitality. 
            Our journey began with a simple vision: to create spaces where memories are made and dreams come to life.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white -mt-16 relative z-20 mx-4 sm:mx-8 lg:mx-16 rounded-xl shadow-2xl overflow-hidden">
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 text-blue-600">
                <Award className="h-6 w-6" />
                <span className="font-semibold">Our Mission</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                Redefining Hospitality, One Guest at a Time
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that true luxury lies not just in elegant accommodations and premium amenities, 
                but in the genuine care and attention we provide to each guest. Our mission is to create 
                a sanctuary where travelers can escape the ordinary and immerse themselves in extraordinary experiences.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                From the moment you arrive until your departure, every interaction is carefully crafted to 
                exceed your expectations and create lasting memories that will bring you back to us again and again.
              </p>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg"
                alt="Hotel lobby"
                className="rounded-xl shadow-xl w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              These principles guide everything we do and shape the exceptional experiences we create for our guests
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg mb-6">
                  <value.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Experienced professionals dedicated to delivering exceptional hospitality and service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                  <div className="text-blue-600 font-medium mb-4">{member.role}</div>
                  <p className="text-gray-600 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Recognition & Awards
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our commitment to excellence has been recognized by industry leaders and guests worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full mx-auto flex items-center justify-center">
                <Award className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">World Travel Awards</h3>
                <p className="text-sm text-gray-600">Leading Hotel Chain 2023</p>
              </div>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full mx-auto flex items-center justify-center">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">TripAdvisor</h3>
                <p className="text-sm text-gray-600">Travelers' Choice 2023</p>
              </div>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-700 rounded-full mx-auto flex items-center justify-center">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Green Key</h3>
                <p className="text-sm text-gray-600">Eco-Certification</p>
              </div>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full mx-auto flex items-center justify-center">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Luxury Travel</h3>
                <p className="text-sm text-gray-600">Excellence Award</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}