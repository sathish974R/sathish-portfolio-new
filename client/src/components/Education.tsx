import { Award, BookOpen, Calendar } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'Sri Amaravathi College of Arts & Science',
      location: 'Karur',
      period: 'October 2021 – March 2024',
      icon: BookOpen,
      details: [
        'Comprehensive coursework in data structures, algorithms, and software engineering',
        'Strong foundation in computer science fundamentals and programming paradigms',
        'Participated in academic projects and coding competitions',
      ],
    },
    {
      degree: 'Java Full Stack Development Certification',
      institution: 'Login360',
      location: 'Chennai',
      period: 'August 2024 – March 2025',
      icon: Award,
      details: [
        'Intensive 8-month program covering Spring Boot microservices and React.js development',
        'Hands-on experience building multiple full-stack applications with real-world architecture patterns',
        'Training in RESTful API design, MySQL database optimization, and production deployment practices',
        'Mastery of Git workflows, Agile development methodologies, and industry best practices',
      ],
    },
  ];

  return (
    <section id="education" className="py-20 md:py-32 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <p className="text-teal-600 font-semibold text-lg mb-2">Learning Journey</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Education & Certifications
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Continuous learning and professional development in computer science and full-stack development
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          {education.map((edu, index) => {
            const IconComponent = edu.icon;
            return (
              <div
                key={index}
                className="relative animate-in fade-in slide-in-from-left-8 duration-700"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Timeline Line */}
                {index < education.length - 1 && (
                  <div className="absolute left-8 top-24 w-1 h-24 bg-gradient-to-b from-teal-500 to-cyan-500 hidden md:block" />
                )}

                {/* Card */}
                <div className="flex gap-6 md:gap-8 mb-12">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full flex items-center justify-center shadow-lg">
                      <IconComponent className="text-white" size={32} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 md:p-8 border border-gray-200 hover:border-teal-300 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                          {edu.degree}
                        </h3>
                        <p className="text-teal-600 font-semibold mt-1">{edu.institution}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-gray-600 mb-4">
                      <Calendar size={18} />
                      <span className="font-medium">{edu.period}</span>
                      <span className="text-gray-400">•</span>
                      <span>{edu.location}</span>
                    </div>

                    {/* Details */}
                    <ul className="space-y-2">
                      {edu.details.map((detail, dIndex) => (
                        <li
                          key={dIndex}
                          className="flex items-start gap-3 text-gray-700"
                        >
                          <span className="text-teal-600 font-bold mt-1">✓</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            {
              label: 'Certifications',
              value: '1+',
              description: 'Professional Certifications',
            },
            {
              label: 'Courses Completed',
              value: '20+',
              description: 'Online & Offline Programs',
            },
            {
              label: 'Learning Focus',
              value: '100%',
              description: 'Commitment to Growth',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 text-center border border-teal-200 hover:shadow-lg transition-all duration-300 animate-in fade-in duration-700"
              style={{ animationDelay: `${(index + 2) * 100}ms` }}
            >
              <div className="text-3xl font-bold text-teal-600 mb-2">{item.value}</div>
              <p className="font-semibold text-gray-900">{item.label}</p>
              <p className="text-gray-600 text-sm mt-1">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
