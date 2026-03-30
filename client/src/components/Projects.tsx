import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Billing Management System',
      description: 'A comprehensive full-stack billing application with customer management, product inventory, and automated invoice generation.',
      technologies: ['Spring Boot', 'React.js', 'MySQL', 'Hibernate', 'REST APIs'],
      highlights: [
        'Architected full-stack application with Spring Boot backend and React.js frontend',
        'Designed normalized MySQL database schema with 8+ tables and optimized indexing',
        'Built 15+ RESTful API endpoints following MVC architecture',
        'Reduced query execution time by 40% on datasets exceeding 10,000 records',
        'Integrated Axios for API consumption with responsive UI components',
      ],
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663494608661/8ht3V9uCubnZmHmC3i2C7L/tech-pattern-YGufZucdaBHTfuXnD8bnu4.webp',
    },
    {
      title: 'Task Management Application',
      description: 'A secure task management system with JWT-based authentication, role-based access control, and comprehensive CRUD operations.',
      technologies: ['Spring Boot', 'React.js', 'MySQL', 'JWT', 'Spring Security'],
      highlights: [
        'Implemented JWT-based authentication and role-based access control (RBAC)',
        'Developed complete CRUD operations with service-repository layer separation',
        'Built dynamic React SPA with React Hooks and React Router',
        'Created reusable component library for consistent UI',
        'Established Git workflow with feature branching and code reviews',
      ],
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663494608661/8ht3V9uCubnZmHmC3i2C7L/hero-bg-1-RGnRgQSAWJ57jDmQ7ZXQVa.webp',
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <p className="text-teal-600 font-semibold text-lg mb-2">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Showcasing my expertise in full-stack development, API design, and database optimization
          </p>
        </div>

        {/* Projects */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 animate-in fade-in slide-in-from-bottom-8"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="grid md:grid-cols-2 gap-0">
                {/* Content */}
                <div className="p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {project.highlights.map((highlight, hIndex) => (
                          <li
                            key={hIndex}
                            className="flex items-start gap-2 text-gray-700"
                          >
                            <span className="text-teal-600 font-bold mt-1">•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, tIndex) => (
                        <span
                          key={tIndex}
                          className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      <button className="inline-flex items-center gap-2 px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all duration-300 font-semibold group/btn">
                        <ExternalLink size={18} />
                        View Project
                      </button>
                      <button className="inline-flex items-center gap-2 px-6 py-2 border-2 border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-all duration-300 font-semibold">
                        <Github size={18} />
                        Code
                      </button>
                    </div>
                  </div>
                </div>

                {/* Image */}
                <div className="hidden md:block bg-gradient-to-br from-teal-100 to-cyan-100 overflow-hidden relative group/image">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover/image:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-16 animate-in fade-in duration-700 delay-500">
          <p className="text-gray-600 mb-4">Interested in seeing more of my work?</p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all duration-300 font-semibold hover:shadow-lg hover:scale-105"
          >
            <Github size={20} />
            Visit My GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
