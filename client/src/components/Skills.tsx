import { Code2, Database, Zap, GitBranch } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages & Frameworks',
      icon: Code2,
      skills: ['Java 8/17', 'Spring Boot', 'Spring MVC', 'Spring Security', 'Hibernate/JPA', 'React.js', 'JavaScript ES6', 'HTML5', 'CSS3'],
    },
    {
      title: 'Database & Tools',
      icon: Database,
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Maven', 'Git', 'GitHub', 'Postman', 'Swagger', 'Docker'],
    },
    {
      title: 'Core Competencies',
      icon: Zap,
      skills: ['RESTful API Design', 'Microservices', 'Database Optimization', 'Test-Driven Development', 'CI/CD', 'Agile/Scrum'],
    },
    {
      title: 'Development Practices',
      icon: GitBranch,
      skills: ['Clean Code', 'OOP Principles', 'Design Patterns', 'Version Control', 'Code Review', 'Documentation'],
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-32 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <p className="text-teal-600 font-semibold text-lg mb-2">My Expertise</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit of technologies and methodologies I use to build robust, scalable applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 rounded-xl p-8 border border-gray-200 hover:border-teal-300 hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon & Title */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-teal-100 rounded-lg group-hover:bg-teal-600 transition-colors duration-300">
                    <IconComponent className="text-teal-600 group-hover:text-white transition-colors duration-300" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-full text-sm font-medium hover:border-teal-600 hover:text-teal-600 hover:bg-teal-50 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Proficiency Levels */}
        <div className="mt-16 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-8 border border-teal-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Proficiency Levels</h3>
          <div className="space-y-6">
            {[
              { label: 'Backend Development (Spring Boot, Microservices)', level: 90 },
              { label: 'Frontend Development (React.js, JavaScript)', level: 85 },
              { label: 'Database Design & Optimization', level: 88 },
              { label: 'RESTful API Design', level: 92 },
              { label: 'DevOps & CI/CD', level: 75 },
            ].map((item, index) => (
              <div key={index} className="animate-in fade-in duration-700" style={{ animationDelay: `${index * 50}ms` }}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700 font-semibold">{item.label}</span>
                  <span className="text-teal-600 font-bold">{item.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-teal-500 to-cyan-500 h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${item.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
