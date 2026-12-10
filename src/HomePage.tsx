
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Stats from './components/Stats';
import Lessons from './components/Lessons';
import FeaturedCourses from './components/FeaturedCourses';
import EnrollCTA from './components/EnrollCTA';
import WhyChooseUs from './components/WhyChooseUs';
import OurProcess from './components/OurProcess';
import Reviews from './components/Reviews';
import RentalMarketplace from './components/RentalMarketplace';
import TrafficSigns from './components/TrafficSigns';
import DLIMSDocsAssistant from './components/DLIMSDocsAssistant';
import CoursePlanner from './components/CoursePlanner';
import { CarRequestsForm, CarRequestsGrid } from './components/CarRequestsDirectory';
import Footer from './components/Footer';
import CTABanner from './components/CTABanner';
import SEO from './components/SEO';
import { Award, Car, Sparkles, ShieldCheck, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Newsletter from './components/Newsletter';

import { ScrollReveal } from './components/ScrollReveal';

export default function HomePage() {
  const [activeService, setActiveService] = useState<'learn' | 'rent' | 'requests'>('learn');

  useEffect(() => {
    if (window.location.hash === '#traffic-signs') {
      const timer = setTimeout(() => {
        const el = document.getElementById('traffic-signs');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 350);
      return () => clearTimeout(timer);
    }
  }, []);

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://godriveify.com/#website",
        "name": "GoDriveify",
        "url": "https://godriveify.com/"
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://godriveify.com/#localbusiness",
        "name": "GoDriveify Driving School",
        "image": "https://godriveify.com/static/godriveify-logo.jpg",
        "telephone": "03097666928",
        "email": "info@godriveify.com",
        "hasMap": "https://maps.google.com/?q=GoDriveify+Driving+School+Millat+Road+Millat+Town+Faisalabad+Punjab+Pakistan",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Millat Road, Millat Town",
          "addressLocality": "Faisalabad",
          "addressRegion": "Punjab",
          "postalCode": "38000",
          "addressCountry": "PK"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "31.4175",
          "longitude": "73.1350"
        },
        "url": "https://godriveify.com/",
        "priceRange": "$$",
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "06:00",
          "closes": "20:00"
        },
        "sameAs": [
          "https://www.facebook.com/GoDriveify/",
          "https://www.instagram.com/godriveify/",
          "https://www.youtube.com/@godriveify",
          "https://x.com/godriveify?s=11",
          "https://maps.google.com/?q=GoDriveify+Driving+School+Millat+Road+Millat+Town+Faisalabad+Punjab+Pakistan"
        ]
      },
      {
        "@type": "EducationalOrganization",
        "name": "GoDriveify Driving Academy",
        "description": "Learn physical manual and automatic car driving with male and female instructors in Faisalabad, Pakistan.",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "bestRating": "5",
          "ratingCount": "380"
        }
      }
    ]
  };

  return (
    <div className="font-sans text-gray-900 bg-gray-50">
      <SEO 
        title="Male & Female Driving School & Car Rentals | GoDriveify"
        description="Faisalabad's top dual-platform: Learn physical manual & automatic driving with certified instructors OR rent verified cars directly from verified local owners."
        keywords="driving school Faisalabad, female driving instructor, rent a car Faisalabad, car rentals Pakistan, peer-to-peer car hire, automatic driving class, manual driving lessons"
        canonical="https://godriveify.com/"
        schema={homeSchema}
      />
      <Navbar />
      <Hero />

      {/* TWO MAIN SERVICES DUAL-STREAM SELECTION TOGGLE */}
      <div className="max-w-7xl mx-auto px-4 -mt-10 sm:-mt-16 relative z-30 mb-8 font-sans">
        <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-2xl border border-gray-150 flex flex-col md:flex-row gap-5 items-center justify-between">
          <div className="text-center md:text-left">
            <h3 className="text-base sm:text-lg font-black text-gray-950 flex items-center gap-1.5 justify-center md:justify-start">
              <span>GoDriveify Hub</span>
              <Sparkles className="w-4 h-4 text-[#FF7112]/90 fill-red-500/10" />
            </h3>
            <p className="text-xs text-gray-400 font-medium">Choose a portal to start your journey</p>
          </div>

          <div className="flex flex-col sm:flex-row bg-gray-50/80 p-1.5 rounded-2xl border border-gray-250/20 w-full md:w-auto gap-2">
            <button 
              onClick={() => setActiveService('learn')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeService === 'learn' 
                  ? 'bg-[#FF7112] text-white shadow-lg shadow-red-500/20' 
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-200/50'
              }`}
              type="button"
            >
              <Award className="w-4.5 h-4.5" />
              <span>Learn Driving</span>
            </button>
            <button 
              onClick={() => setActiveService('rent')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeService === 'rent' 
                  ? 'bg-gray-900 text-white shadow-lg shadow-gray-950/20' 
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-200/50'
              }`}
              type="button"
            >
              <Car className="w-4.5 h-4.5" />
              <span>Rent a Car</span>
            </button>
            <button 
              onClick={() => setActiveService('requests')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeService === 'requests' 
                  ? 'bg-[#FF7112] text-white shadow-lg shadow-orange-500/20' 
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-200/50'
              }`}
              type="button"
            >
              <Users className="w-4.5 h-4.5" />
              <span>Car Requests</span>
            </button>
          </div>
        </div>
      </div>

      {/* CONDITIONAL COMPONENT TREE RENDERING WITH INTERACTIVE TRANSITIONS */}
      <AnimatePresence mode="wait">
        {activeService === 'learn' && (
          <motion.div
            key="driving-school-portal"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <ScrollReveal direction="up"><Features /></ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}><About /></ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}><Stats /></ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}><Lessons /></ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}><FeaturedCourses /></ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}><CoursePlanner /></ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}><EnrollCTA /></ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}><WhyChooseUs /></ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}><TrafficSigns /></ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}><DLIMSDocsAssistant /></ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}><OurProcess /></ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}><Reviews /></ScrollReveal>
          </motion.div>
        )}
        {activeService === 'rent' && (
          <motion.div
            key="rent-car-marketplace"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <ScrollReveal direction="up" delay={0.1}><RentalMarketplace /></ScrollReveal>
          </motion.div>
        )}
        {activeService === 'requests' && (
          <motion.div
            key="car-requests-directory"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16"
          >
            <ScrollReveal direction="up" delay={0.1}><CarRequestsForm /></ScrollReveal>
            <ScrollReveal direction="up" delay={0.2}><CarRequestsGrid /></ScrollReveal>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollReveal direction="up" delay={0.1}><Newsletter /></ScrollReveal>
      <ScrollReveal direction="up" delay={0.1}><CTABanner /></ScrollReveal>
      <ScrollReveal direction="up" delay={0.2}><Footer /></ScrollReveal>
    </div>
  );
}


