import { useAuth } from "@/_core/hooks/useAuth";
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Downloads from '@/components/Downloads';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

/**
 * Design Philosophy: Modern Minimalist with Teal Accents
 * - Clean white background with strategic teal (#0d9488) accents
 * - Strong typography hierarchy using Poppins (headings) and Inter (body)
 * - Asymmetric layouts with ample whitespace
 * - Smooth animations and micro-interactions
 * - Professional yet approachable aesthetic
 * 
 * Full-Stack Features:
 * - File storage integration for resume/certificates
 * - Database-backed file management
 * - User authentication for file uploads
 */
export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  const { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Downloads />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
