import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663494608661/8ht3V9uCubnZmHmC3i2C7L/hero-bg-1-RGnRgQSAWJ57jDmQ7ZXQVa.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Content */}
      <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
          <div className="space-y-4">
            <p className="text-teal-600 font-semibold text-lg">Welcome to my portfolio</p>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Hi, I'm <span className="text-teal-600">Sathish</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-medium">
              Java Full Stack Developer
            </p>
          </div>

          <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
            I build scalable web applications using Spring Boot, React.js, and modern cloud technologies. 
            Passionate about clean code, microservices architecture, and creating exceptional user experiences.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all duration-300 hover:shadow-lg hover:scale-105 font-semibold"
            >
              View My Work <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-all duration-300 font-semibold"
            >
              Get in Touch
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 pt-4">
            <a
              href="https://linkedin.com/in/sathishsr974"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-teal-100 hover:text-teal-600 transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-teal-100 hover:text-teal-600 transition-all duration-300 hover:scale-110"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="mailto:sathishsr974@gmail.com"
              className="p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-teal-100 hover:text-teal-600 transition-all duration-300 hover:scale-110"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>

        {/* Right Side - Tech Pattern */}
        <div className="hidden md:flex items-center justify-center animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
          <div className="relative w-full max-w-md h-96">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663494608661/8ht3V9uCubnZmHmC3i2C7L/tech-pattern-YGufZucdaBHTfuXnD8bnu4.webp"
              alt="Tech Pattern"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-500 text-sm">Scroll to explore</p>
          <svg
            className="w-6 h-6 text-teal-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
