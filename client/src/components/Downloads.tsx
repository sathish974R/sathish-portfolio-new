import FileUpload from './FileUpload';
import { useAuth } from '@/_core/hooks/useAuth';
import { Lock, LogIn } from 'lucide-react';
import { getLoginUrl } from '@/const';

export default function Downloads() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <section id="downloads" className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="container">
          <div className="text-center">
            <p className="text-gray-500">Loading...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="downloads" className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <p className="text-teal-600 font-semibold text-lg mb-2">Resources</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Downloads & Files
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Access my resume, certificates, and project documentation
          </p>
        </div>

        {!isAuthenticated ? (
          // Login Required Message
          <div className="max-w-2xl mx-auto bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-12 border-2 border-teal-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Lock className="mx-auto text-teal-600 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Sign In to Access Files</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Please log in to view and download my resume, certificates, and project files.
            </p>
            <a
              href={getLoginUrl()}
              className="inline-flex items-center gap-2 px-8 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all duration-300 font-semibold hover:shadow-lg hover:scale-105"
            >
              <LogIn size={20} />
              Sign In
            </a>
          </div>
        ) : (
          // File Upload Sections
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="animate-in fade-in slide-in-from-left-8 duration-700">
              <FileUpload
                fileType="resume"
                title="Resume"
                description="Upload your resume or CV document"
              />
            </div>

            <div className="animate-in fade-in slide-in-from-right-8 duration-700 delay-100">
              <FileUpload
                fileType="certificate"
                title="Certificates"
                description="Upload your certifications and credentials"
              />
            </div>

            <div className="animate-in fade-in slide-in-from-left-8 duration-700 delay-200">
              <FileUpload
                fileType="project"
                title="Project Files"
                description="Share project documentation and assets"
              />
            </div>

            <div className="animate-in fade-in slide-in-from-right-8 duration-700 delay-300">
              <FileUpload
                fileType="other"
                title="Other Documents"
                description="Upload any other relevant files"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
