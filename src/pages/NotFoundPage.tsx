import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

/**
 * Client-side fallback view for unknown SPA routes.
 */
export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">
      <SEO
        title="404 - Page Not Found | GoDriveify"
        description="The page you requested could not be found on GoDriveify."
        robots="noindex, nofollow"
      />
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-28">
        <div className="max-w-lg w-full text-center bg-slate-900/80 border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl">
          <p className="text-6xl font-black text-[#FF7112] mb-3">404</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Page Not Found
          </h1>
          <p className="text-slate-400 text-sm sm:text-base mb-8">
            The page you requested does not exist or may have been moved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="px-6 py-3 rounded-full bg-[#FF7112] hover:bg-[#E05A00] text-white font-bold text-sm transition"
            >
              Back to Home
            </Link>
            <Link
              to="/services"
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/15 transition"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
