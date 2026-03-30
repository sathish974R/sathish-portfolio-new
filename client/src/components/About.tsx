import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const highlights = [
    'Full Stack Development with Spring Boot & React.js',
    'RESTful API Design & Microservices Architecture',
    'Database Optimization & Performance Tuning',
    'Agile/Scrum Development Practices',
    'Test-Driven Development (TDD)',
    'CI/CD Pipeline Implementation',
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-in fade-in slide-in-from-left-8 duration-700">
            <div>
              <p className="text-teal-600 font-semibold text-lg mb-2">About Me</p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Results-Driven Developer
              </h2>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed">
              I'm a Java Full Stack Developer based in Chennai, India, with a passion for building 
              scalable web applications. With a strong foundation in object-oriented programming and 
              modern development practices, I specialize in creating end-to-end solutions that solve 
              real-world problems.
            </p>

            <p className="text-gray-700 text-lg leading-relaxed">
              My expertise spans from designing robust backend systems using Spring Boot and microservices 
              architecture to building responsive, user-friendly interfaces with React.js. I'm committed 
              to writing clean, maintainable code and following industry best practices.
            </p>

            {/* Highlights */}
            <div className="space-y-3 pt-4">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 animate-in fade-in slide-in-from-left-4 duration-500"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CheckCircle2 className="text-teal-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700 font-medium">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Stats */}
          <div className="grid grid-cols-2 gap-6 animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
            {/* Stat Card 1 */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="text-4xl font-bold text-teal-600 mb-2">2+</div>
              <p className="text-gray-700 font-semibold">Years of Experience</p>
              <p className="text-gray-500 text-sm mt-1">Full Stack Development</p>
            </div>

            {/* Stat Card 2 */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="text-4xl font-bold text-teal-600 mb-2">5+</div>
              <p className="text-gray-700 font-semibold">Projects Completed</p>
              <p className="text-gray-500 text-sm mt-1">End-to-End Solutions</p>
            </div>

            {/* Stat Card 3 */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="text-4xl font-bold text-teal-600 mb-2">15+</div>
              <p className="text-gray-700 font-semibold">API Endpoints</p>
              <p className="text-gray-500 text-sm mt-1">Built & Deployed</p>
            </div>

            {/* Stat Card 4 */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="text-4xl font-bold text-teal-600 mb-2">100%</div>
              <p className="text-gray-700 font-semibold">Commitment</p>
              <p className="text-gray-500 text-sm mt-1">To Quality Code</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
