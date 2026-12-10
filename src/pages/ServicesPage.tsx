import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CTABanner from '../components/CTABanner';
import SEO from '../components/SEO';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Car, CheckCircle2, DollarSign, Calendar, ShieldCheck, 
  ArrowRight, Mail, Phone, Users, Sparkles, UploadCloud, 
  TrendingUp, FileText, Check, HelpCircle, Star, MessageSquare 
} from 'lucide-react';
import Newsletter from '../components/Newsletter';
import { ScrollReveal } from '../components/ScrollReveal';
import { insertDrivingBooking } from '../lib/supabase';

interface DrivingCourse {
  id: string;
  courseTitle: string;
  courseDescription: string;
  courseFee: string;
  carImage: string;
  lessonDuration: string;
  dailyTime: string;
  theoryDuration: string;
  coursePeriod: string;
  additionalTime: string;
}

export default function ServicesPage() {
  const [courses, setCourses] = useState<DrivingCourse[]>([]);
  const contactFormRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<'driving' | 'rent' | 'sale'>('driving');

  // Ensure high performance instant playback of services video
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      // Let browser start playing natively from preloaded buffer
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          console.log("Autoplay was prevented by browser, adding backup interaction listeners...", err);
          
          // Backup: Play as soon as user touches or clicks the screen
          const playOnInteraction = () => {
            if (video) {
              video.play().then(() => {
                document.removeEventListener('click', playOnInteraction);
                document.removeEventListener('touchstart', playOnInteraction);
              }).catch(e => console.log("Interaction play failed:", e));
            }
          };
          document.addEventListener('click', playOnInteraction);
          document.addEventListener('touchstart', playOnInteraction);
        });
      }
    }
  }, []);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    email: '',
    whatsappNumber: '',
    inquiryType: 'Learn Driving / Course Inquiry',
    message: ''
  });

  // Automatically sync Inquiry Type when activeTab is selected
  useEffect(() => {
    let mapping = 'Learn Driving / Course Inquiry';
    if (activeTab === 'rent') {
      mapping = 'Rent My Vehicle out';
    } else if (activeTab === 'sale') {
      mapping = 'List My Vehicle for Selling';
    }
    setFormData(prev => ({
      ...prev,
      inquiryType: mapping
    }));
  }, [activeTab]);

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submissionTicketId, setSubmissionTicketId] = useState('');

  useEffect(() => {
    const resolveCarImage = (url: string, title?: string) => {
      if (!url) return "/static/basic_driving_course_1782284625178.jpg";
      const lowerUrl = url.toLowerCase();
      const lowerTitle = (title || "").toLowerCase();
      if (lowerUrl.includes("photo-1549317661-bd32c8ce0db2") || lowerTitle.includes("basic") || lowerUrl.includes("basic_driving_course")) {
        return "/static/basic_driving_course_1782284625178.jpg";
      }
      if (lowerUrl.includes("photo-1542282088-fe8426682b8f") || lowerTitle.includes("standard") || lowerUrl.includes("standard_driving_course")) {
        return "/static/standard_driving_course_1782284602847.jpg";
      }
      if (lowerUrl.includes("photo-1449965408869-eaa3f722e40d") || lowerTitle.includes("premium") || lowerUrl.includes("premium_driving_course")) {
        return "/static/premium_driving_course_1782284580290.jpg";
      }
      return url;
    };

    const syncDrivingCourses = () => {
      const saved = localStorage.getItem('driving_courses_v4');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const resolved = parsed.map((c: any) => ({
              ...c,
              carImage: resolveCarImage(c.carImage, c.courseTitle)
            }));
            setCourses(resolved);
          } else {
            setCourses(DEFAULT_PRICING_COURSES);
          }
        } catch (e) {
          setCourses(DEFAULT_PRICING_COURSES);
        }
      } else {
        setCourses(DEFAULT_PRICING_COURSES);
        localStorage.setItem('driving_courses_v4', JSON.stringify(DEFAULT_PRICING_COURSES));
      }
    };

    const DEFAULT_PRICING_COURSES = [
      {
        id: "course-1",
        courseTitle: "Basic Driving Course",
        courseDescription: "Excellent foundational course covering vital steering control, brake safety, and real-world road signals.",
        courseFee: "15000",
        carImage: "/static/basic_driving_course_1782284625178.jpg",
        lessonDuration: "10 Driving Classes Included",
        dailyTime: "1,500 PKR Per Class Rate",
        theoryDuration: "35 Mins Practice Lesson",
        coursePeriod: "10 Days Training Duration",
        additionalTime: "Essential Signboard Theory"
      },
      {
        id: "course-2",
        courseTitle: "Standard Driving Course",
        courseDescription: "Our most popular training track covering parallel parking, reverse controls, and highway driving confidence.",
        courseFee: "20000",
        carImage: "/static/standard_driving_course_1782284602847.jpg",
        lessonDuration: "15 Driving Classes Included",
        dailyTime: "1,333 PKR Per Class Rate",
        theoryDuration: "35 Mins Practice Lesson",
        coursePeriod: "15 Days Training Duration",
        additionalTime: "Highway Session & Parking Guide"
      },
      {
        id: "course-3",
        courseTitle: "Premium Driving Course",
        courseDescription: "Complete masterclass including city grid navigation, night driving safety, and expert-level license exam preparation.",
        courseFee: "25000",
        carImage: "/static/premium_driving_course_1782284580290.jpg",
        lessonDuration: "20 Driving Classes Included",
        dailyTime: "1,250 PKR Per Class Rate",
        theoryDuration: "35 Mins Practice Lesson",
        coursePeriod: "20 Days Complete Mastery Plan",
        additionalTime: "Full License Test Preparation"
      }
    ];

    syncDrivingCourses();
    window.addEventListener('storage', syncDrivingCourses);
    window.addEventListener('driving_courses_updated', syncDrivingCourses);

    return () => {
      window.removeEventListener('storage', syncDrivingCourses);
      window.removeEventListener('driving_courses_updated', syncDrivingCourses);
    };
  }, []);

  // Smooth scroll to inquiry form
  const scrollToContact = (inquiryType: string, customMessage: string) => {
    setFormData(prev => ({
      ...prev,
      inquiryType: inquiryType,
      message: customMessage
    }));
    
    if (inquiryType === 'Learn Driving / Course Inquiry') {
      setActiveTab('driving');
    } else if (inquiryType === 'Rent My Vehicle out') {
      setActiveTab('rent');
    } else if (inquiryType === 'List My Vehicle for Selling') {
      setActiveTab('sale');
    }
    
    if (contactFormRef.current) {
      contactFormRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Launch Onboard Car Modal
  const handleOnboardCarModal = () => {
    window.dispatchEvent(new Event('open-listing-modal'));
  };

  // Handle inquiry submit
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.whatsappNumber) {
      alert('Please fill out all mandatory fields registered with the asterisk *');
      return;
    }

    const ticketId = 'GD' + Math.floor(100000 + Math.random() * 900000).toString();
    setSubmissionTicketId(ticketId);

    // Persist inquiry in localStorage safely
    try {
      const stored = localStorage.getItem('contact_inquiries');
      const inquiriesList = stored ? JSON.parse(stored) : [];
      const newInquiry = {
        ticketId,
        ...formData,
        timestamp: new Date().toISOString()
      };
      inquiriesList.unshift(newInquiry);
      localStorage.setItem('contact_inquiries', JSON.stringify(inquiriesList));
      window.dispatchEvent(new Event('inquiry_submitted'));

      // Also persist training driving course request/enquiry directly in Supabase driving_bookings
      insertDrivingBooking({
        id: 'bk-' + ticketId,
        courseId: 'services-page-form',
        courseName: formData.inquiryType || 'Learn Driving / Course Inquiry',
        price: '15000',
        customerName: formData.fullName,
        phone: formData.whatsappNumber,
        email: formData.email || '',
        startingDate: new Date().toLocaleDateString(),
        preferredSlot: `Message: ${formData.message || 'No additional remarks.'}. Service Ticket ID: ${ticketId}`,
        status: 'Pending'
      });
    } catch (err) {
      console.error(err);
    }

    setFormSubmitted(true);
  };

  // Reset form
  const handleResetForm = () => {
    setFormSubmitted(false);
    setFormData({
      fullName: '',
      fatherName: '',
      email: '',
      whatsappNumber: '',
      inquiryType: 'Learn Driving / Course Inquiry',
      message: ''
    });
  };

  // Resume form on WhatsApp
  const handleWhatsAppRedirect = () => {
    const textStr = `*GoDriveify Service Ticket: ${submissionTicketId}*\n\n` + 
                    `*Name:* ${formData.fullName}\n` +
                    (formData.fatherName ? `*Father's Name:* ${formData.fatherName}\n` : '') +
                    `*Inquiry:* ${formData.inquiryType}\n` +
                    `*WhatsApp:* ${formData.whatsappNumber}\n` +
                    `*Message:* ${formData.message}`;
    const encoded = encodeURIComponent(textStr);
    window.open(`https://wa.me/923097666928?text=${encoded}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <SEO 
        title="Premium Vehicle Services & Driving School | GoDriveify Faisalabad"
        description="Comprehensive services covering Faisalabad's top driving school academy, dual-clutch car rental pipeline, and zero-commission verified direct car selling."
        keywords="driving school services Faisalabad, female driving instructor services, car rental fleet Faisalabad, direct car sale Pakistan"
        canonical="https://godriveify.com/services"
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "GoDriveify Driving Lessons, Car Rentals & Vehicle Services",
          "provider": {
            "@type": "LocalBusiness",
            "name": "GoDriveify Driving School",
            "url": "https://godriveify.com/"
          },
          "areaServed": "Faisalabad, Punjab, Pakistan",
          "url": "https://godriveify.com/services"
        }}
      />
      <Navbar />

      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-white border-b border-gray-100 pt-4 sm:pt-6 lg:pt-8 pb-5 lg:pb-8">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <span className="inline-flex items-center gap-1 bg-[#FF7112]/10 border border-[#FF7112]/20 text-[#E05A00] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" /> All-in-One Automobile Hub
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-none mb-6">
                Get Behind the Wheel. <br />
                <span className="text-[#E05A00]">Explore Our Services.</span>
              </h1>
              <p className="max-w-xl text-slate-500 text-base sm:text-lg leading-relaxed font-medium">
                Whether you are here to learn defensive driving, build steady passive income by renting your vehicle, or list your car for a high-value hassle-free sale, GoDriveify is your premium partner.
              </p>
            </div>
          
            <div className="hidden lg:flex justify-center items-center relative">
              <div className="w-full max-w-2xl sm:max-w-3xl aspect-video z-10 relative bg-white overflow-hidden flex items-center justify-center rounded-none border-none outline-none">
                
                {/* Fallback image + dynamic shimmering loader shown instantly */}
                {!videoLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-20">
                    <img 
                      src="https://i.pinimg.com/736x/e0/17/dc/e017dc0d6404b25d6cdfcd53ed0146b6.jpg"
                      alt="Starting GoDriveify preview"
                      className="absolute inset-0 w-full h-full object-cover opacity-20 filter blur-xs select-none pointer-events-none mix-blend-multiply"
                      referrerPolicy="no-referrer"
                    />
                    <div className="relative flex flex-col items-center gap-3">
                      <div className="w-9 h-9 border-2 border-slate-100 border-t-[#E05A00] rounded-full animate-spin" />
                      <span className="text-[10px] font-black uppercase text-[#E05A00]/80 tracking-widest animate-pulse">Initializing Hub Preview...</span>
                    </div>
                  </div>
                )}
                
                <video 
                  ref={videoRef}
                  autoPlay={true} 
                  loop={true} 
                  muted={true} 
                  playsInline={true} 
                  preload="auto"
                  onCanPlay={() => setVideoLoaded(true)}
                  onLoadedData={() => setVideoLoaded(true)}
                  className={`w-full h-full object-cover select-none pointer-events-none rounded-none mix-blend-multiply transition-opacity duration-700 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
                  style={{
                    maskImage: 'radial-gradient(ellipse 95% 85% at 50% 45%, black 65%, transparent 95%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 95% 85% at 50% 45%, black 65%, transparent 95%)'
                  }}
                >
                  <source src="/service%20page-1.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col md:flex-row flex-nowrap justify-center items-center gap-4 overflow-x-auto pb-4">
            <button 
              id="tab-btn-driving"
              onClick={() => setActiveTab('driving')}
              className={`whitespace-nowrap px-6 sm:px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                activeTab === 'driving' 
                  ? 'bg-[#E05A00] hover:bg-red-800 text-white shadow-lg border-transparent shadow-red-700/20' 
                  : 'bg-white border-slate-200 text-slate-700 hover:text-[#B34700] hover:border-[#FF7112]/30 hover:bg-[#FF7112]/10/30'
              }`}
            >
              LEARN DRIVING
            </button>
            <button 
              id="tab-btn-rent"
              onClick={() => setActiveTab('rent')}
              className={`whitespace-nowrap px-6 sm:px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                activeTab === 'rent' 
                  ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-lg border-transparent shadow-slate-900/20' 
                  : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              PASSIVE RENT PIPELINE
            </button>
            <button 
              id="tab-btn-sale"
              onClick={() => setActiveTab('sale')}
              className={`whitespace-nowrap px-6 sm:px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                activeTab === 'sale' 
                  ? 'bg-red-950 hover:bg-red-900 text-white shadow-lg border-transparent shadow-red-950/20' 
                  : 'bg-white border-slate-200 text-slate-700 hover:text-slate-905 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              LIST CAR FOR SALE
            </button>
          </div>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {activeTab === 'driving' && (
          <motion.div
            key="driving-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {/* SECTION A: Driving School Hub */}
            <section id="driving-school" className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-xs font-black uppercase tracking-widest text-[#E05A00]">Section A</span>
            <h2 className="text-3.5xl sm:text-4xl font-black text-slate-900 mt-1 mb-3">
              Professional Driving Academy
            </h2>
            <p className="text-slate-500 font-medium text-sm">
              Premium licensed programs tailored to all skill levels with dual-clutch cars, flexible daily timings, and expert matching.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.length > 0 ? (
              courses.map((pkg, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15, ease: "easeOut" }}
                  key={pkg.id}
                  className="h-full bg-white rounded-3xl border border-slate-100 shadow-lg hover:shadow-2xl hover:border-[#FF7112]/20 hover:-translate-y-3 transition-all duration-300 ease-out overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Course Image */}
                    <div className="relative aspect-video bg-gray-50 overflow-hidden group">
                      <img 
                        src={pkg.carImage} 
                        alt={pkg.courseTitle} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 right-4 bg-slate-900/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider font-mono">
                        Official Track
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-2xl font-black text-slate-900 mb-2 leading-none">{pkg.courseTitle}</h3>
                      <p className="text-slate-500 font-medium text-xs leading-relaxed mb-6">{pkg.courseDescription}</p>

                      {/* Course Fee Badge inside Service layout */}
                      <div className="bg-[#FF7112]/10 text-red-850 p-4 rounded-xl flex items-center justify-between mb-6 border border-[#FF7112]/20/50">
                        <span className="text-xs font-extrabold uppercase tracking-widest text-[#E05A00]">Course Fee</span>
                        <div className="text-right">
                          <span className="text-2xl font-black font-sans leading-none">{parseInt(pkg.courseFee).toLocaleString()}</span>
                          <span className="text-[10px] font-bold ml-1">PKR Only</span>
                        </div>
                      </div>

                      {/* Service Spec Bullet Checkpoints */}
                      <div className="space-y-3 ps-1">
                        {pkg.lessonDuration && (
                          <div className="flex items-center gap-2.5 text-xs text-slate-650 font-semibold">
                            <CheckCircle2 className="w-4 h-4 text-[#E05A00] shrink-0" />
                            <span>{pkg.lessonDuration}</span>
                          </div>
                        )}
                        {pkg.dailyTime && (
                          <div className="flex items-center gap-2.5 text-xs text-slate-650 font-semibold">
                            <CheckCircle2 className="w-4 h-4 text-[#E05A00] shrink-0" />
                            <span>{pkg.dailyTime}</span>
                          </div>
                        )}
                        {pkg.theoryDuration && (
                          <div className="flex items-center gap-2.5 text-xs text-slate-650 font-semibold">
                            <CheckCircle2 className="w-4 h-4 text-[#E05A00] shrink-0" />
                            <span>{pkg.theoryDuration}</span>
                          </div>
                        )}
                        {pkg.coursePeriod && (
                          <div className="flex items-center gap-2.5 text-xs text-slate-650 font-semibold">
                            <CheckCircle2 className="w-4 h-4 text-[#E05A00] shrink-0" />
                            <span>{pkg.coursePeriod}</span>
                          </div>
                        )}
                        {pkg.additionalTime && (
                          <div className="flex items-center gap-2.5 text-xs text-slate-650 font-semibold">
                            <CheckCircle2 className="w-4 h-4 text-[#E05A00] shrink-0" />
                            <span>{pkg.additionalTime}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button 
                      onClick={() => scrollToContact(
                        'Learn Driving / Course Inquiry', 
                        `Hi GoDriveify Team, I am extremely interested in enrolling in your "${pkg.courseTitle}" driving program which costs PKR ${parseInt(pkg.courseFee).toLocaleString()}/-. Please guide me on scheduling daily slots.`
                      )}
                      className="w-full bg-[#E05A00] hover:bg-red-800 text-white py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer text-center block"
                    >
                      Book This Course
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-10 text-slate-400 font-medium">
                Syncing premium driving courses...
              </div>
            )}
          </div>
        </div>
      </section>
          </motion.div>
        )}

        {activeTab === 'rent' && (
          <motion.div
            key="rent-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {/* SECTION B: Rent Your Car */}
            <section id="rent-car" className="py-8 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-xs font-black uppercase tracking-widest text-[#E05A00]">Section B</span>
            <h2 className="text-3.5xl sm:text-4xl font-black text-slate-900 mt-1 mb-3">
              Passive Income Rental Pipeline
            </h2>
            <p className="text-slate-500 font-medium text-sm">
              Turn your parked, inactive vehicle into consistent daily or monthly revenue with our verified multi-vendor pipeline.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ScrollReveal direction="up" delay={0.1}>
            <div className="h-full bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-[#FF7112]/10 text-[#E05A00] rounded-xl flex items-center justify-center font-extrabold text-sm mb-4">
                  01
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-2">Register Your Vehicle</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  List your car by keying in model, pictures, and official documents. Our executive squad verifies your files instantly.
                </p>
              </div>
            </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2}>
            <div className="h-full bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-[#FF7112]/10 text-[#E05A00] rounded-xl flex items-center justify-center font-extrabold text-sm mb-4">
                  02
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-2">Trusted Verification</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  We check your vehicle mechanical health, AC function, and suspension parameters to secure official premium certifications.
                </p>
              </div>
            </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.3}>
            <div className="h-full bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-[#FF7112]/10 text-[#E05A00] rounded-xl flex items-center justify-center font-extrabold text-sm mb-4">
                  03
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-2">Receive Bookings</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  Your car sits live on Faisalabad's highest traffic rental page. Booking requests flow instantly to your registered WhatsApp.
                </p>
              </div>
            </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.4}>
            <div className="h-full bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-[#FF7112]/10 text-[#E05A00] rounded-xl flex items-center justify-center font-extrabold text-sm mb-4">
                  04
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-2">Guaranteed Earnings</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  Earn up to PKR 150,000/month. Enjoy guaranteed security deposits, clear legal contracts, and robust tracing checks.
                </p>
              </div>
            </div>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" delay={0.1}>
          <div className="mt-12 bg-white rounded-3xl p-8 border border-slate-100 shadow-md text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-black text-slate-900 mb-2 leading-tight">Got an Inactive Sedan or Hatchback in Faisalabad?</h3>
            <p className="text-slate-500 text-xs sm:text-sm font-medium leading-relaxed mb-6 max-w-xl mx-auto">
              Our registered platform vendors enjoy full support, digital tracking, and background-vetted premium clients. Fill in the inquiry form below or launch our instant onboarding portal.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button 
                onClick={handleOnboardCarModal}
                className="bg-[#E05A00] hover:bg-red-800 text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Launch Onboarding Portal
              </button>
              <button 
                onClick={() => scrollToContact(
                  'Rent My Vehicle out',
                  'Hello, I want to list my vehicle for rent. Please guide me regarding verification steps, rental income parameters, and mechanical checks.'
                )}
                className="bg-slate-900 hover:bg-slate-850 text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Inquire For Renting out
              </button>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>
          </motion.div>
        )}

        {activeTab === 'sale' && (
          <motion.div
            key="sale-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {/* SECTION C: List Your Car for Sale */}
            <section id="sell-car" className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-xs font-black uppercase tracking-widest text-[#E05A00]">Section C</span>
            <h2 className="text-3.5xl sm:text-4xl font-black text-slate-900 mt-1 mb-3">
              Zero-Hassle Direct Car Sales
            </h2>
            <p className="text-slate-500 font-medium text-sm">
              List your car directly with zero-commission stress. Sell your ride inside Faisalabad with maximum executive transparency.
            </p>
          </div>

          {/* Clean Executive Minimalist Section */}
          <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-7 space-y-6">
              {/* Premium Bullet Points with Catchy AI Sales Copy */}
              <div className="p-4 rounded-2xl bg-[#FF7112]/10/50 border border-[#FF7112]/20 inline-block">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#B34700] flex items-center gap-1">
                  <Star className="w-4 h-4 fill-red-800" /> Premium Direct Trade Offer
                </span>
              </div>
              <h3 className="text-3xl font-black text-slate-900 leading-tight">
                Skip the Dealer Games. <br />
                Flip Your Car For Maximum Value Within 48 Hours.
              </h3>
              <p className="text-slate-500 font-medium text-sm leading-relaxed">
                Selling your car through brick-and-mortar showrooms or unregulated classifieds is tiring. Shady agents, low-ball dealer offers, and hundreds of useless inquiries waste your precious weekends. 
              </p>
              <p className="text-slate-650 font-bold text-sm leading-relaxed border-l-4 border-red-700 pl-4 bg-slate-50 py-3 rounded-r-xl">
                "Our technology lists your vehicle directly to highly serious buyers with zero directory charge, handles complete document transfer verification, and guarantees instant escrow payments."
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#E05A00] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">No Dealer Commissions</h5>
                    <p className="text-[11px] text-slate-400 font-medium">Keep 100% of your selling price, transparent & direct.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#E05A00] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">Professional Photography</h5>
                    <p className="text-[11px] text-slate-400 font-medium">We catalog and render high-resolution photos of your ride.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#E05A00] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">Vetted Genuine Buyers</h5>
                    <p className="text-[11px] text-slate-400 font-medium">No spam, only verified, serious corporate offers managed by us.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#E05A00] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">Safe Title Transfer Escrow</h5>
                    <p className="text-[11px] text-slate-400 font-medium">Full bank security and biometrics paperwork assistance.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Static Interactive Widget for Sales Stats */}
            <ScrollReveal direction="up" delay={0.2} className="lg:col-span-5 h-full relative">
            <div className="bg-slate-50 border border-slate-200/50 p-6 sm:p-8 rounded-3xl relative h-full">
              <div className="absolute -top-3 -right-3 bg-[#E05A00] text-white font-bold text-[10px] tracking-widest px-3 py-1 rounded-full shadow-md uppercase">
                DIRECT SELLING
              </div>
              <h4 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#E05A00]" /> Executive Metrics
              </h4>
              
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Average Selling Time</span>
                    <span className="text-lg font-black text-slate-900 leading-none">42 Hours</span>
                  </div>
                  <span className="text-xs bg-green-50 text-green-700 font-extrabold px-2.5 py-1 rounded-md">92% faster</span>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Dealer Commission Saved</span>
                    <span className="text-lg font-black text-slate-900 leading-none">PKR 50,000+</span>
                  </div>
                  <span className="text-xs bg-green-50 text-green-700 font-extrabold px-2.5 py-1 rounded-md">Save Lakhs</span>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Verified Active Buyers</span>
                    <span className="text-lg font-black text-slate-900 leading-none">4,120+ Users</span>
                  </div>
                  <span className="text-xs bg-[#FF7112]/10 text-[#B34700] font-extrabold px-2.5 py-1 rounded-md">Live Cash Offers</span>
                </div>
              </div>

              <button 
                onClick={() => scrollToContact(
                  'List My Vehicle for Selling',
                  'Dear GoDriveify Team, I am looking to list my vehicle for sale. Detail: [Insert model, year, and demand here]. Please arrange a certified mechanical inspection session.'
                )}
                className="w-full mt-8 bg-slate-900 hover:bg-slate-850 text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer text-center block"
              >
                List Your Ride For Sale
              </button>
            </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollReveal direction="up" delay={0.1}><Newsletter /></ScrollReveal>

      {/* BOTTOM INQUIRY FORM */}
      <section ref={contactFormRef} className="py-8 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <div className="flex flex-wrap justify-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 bg-[#FF7112]/10 border border-[#FF7112]/20 text-[#E05A00] px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                <MessageSquare className="w-3.5 h-3.5 text-[#E05A00]" /> Secure Your Training Slot
              </span>
              <span className="inline-flex items-center gap-1 bg-green-50 border border-green-200 text-green-700 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                ⚡ Instantly processed over WhatsApp
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-none mb-4">
              Get Enrolled Today
            </h2>
            <p className="text-slate-500 font-medium text-sm sm:text-base leading-relaxed">
              Fill in the form below. Our customer concierge matches your intent within 30 minutes to route you directly into our secure pipeline.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-10 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-[#E05A00]" />
            
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleFormSubmit}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Muhammad Raza" 
                      className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#FF7112] focus:border-[#FF7112] outline-none transition text-sm font-medium"
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                        Email Address (Optional)
                      </label>
                      <input 
                        type="email" 
                        placeholder="e.g. name@domain.com" 
                        className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#FF7112] focus:border-[#FF7112] outline-none transition text-sm font-medium"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                        WhatsApp Number *
                      </label>
                      <input 
                        required
                        type="tel" 
                        placeholder="e.g. 03097666928" 
                        className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#FF7112] focus:border-[#FF7112] outline-none transition text-sm font-mono font-bold"
                        value={formData.whatsappNumber}
                        onChange={e => setFormData({ ...formData, whatsappNumber: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* MANDATORY STYLED HTML DROPDOWN FIELD INQUIRY TYPE */}
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                      Inquiry Type *
                    </label>
                    <select 
                      required
                      className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#FF7112] focus:border-[#FF7112] outline-none bg-white transition text-xs sm:text-sm font-extrabold text-slate-900 cursor-pointer"
                      value={formData.inquiryType}
                      onChange={e => {
                        const val = e.target.value;
                        setFormData({ ...formData, inquiryType: val });
                        if (val === 'Learn Driving / Course Inquiry') {
                          setActiveTab('driving');
                        } else if (val === 'Rent My Vehicle out') {
                          setActiveTab('rent');
                        } else if (val === 'List My Vehicle for Selling') {
                          setActiveTab('sale');
                        }
                      }}
                    >
                      <option value="Learn Driving / Course Inquiry">Learn Driving / Course Inquiry</option>
                      <option value="Rent My Vehicle out">Rent My Vehicle out</option>
                      <option value="List My Vehicle for Selling">List My Vehicle for Selling</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                      Message / Special Queries *
                    </label>
                    <textarea 
                      required
                      rows={4} 
                      placeholder="Type details such as desired timing, transmission mode, vehicle configuration registration year or initial sale demand value..." 
                      className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#FF7112] focus:border-[#FF7112] outline-none transition text-sm font-medium resize-none leading-relaxed"
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-semibold leading-relaxed text-slate-500 flex gap-2.5 items-start">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#E05A00] shrink-0 mt-0.5" />
                    <p>
                      By submitting or listing, you authorize GoDriveify support to review your registered assets and reach out directly at the WhatsApp number specified under Pakistani regulatory biometrics checks.
                    </p>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#E05A00] hover:bg-red-800 text-white py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer shadow-md"
                  >
                    Secure My Training Slot
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 bg-green-50 border border-green-200 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>
                  
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Slot Reserved Successfully!</h3>
                  <p className="text-xs text-slate-500 mt-2 font-bold uppercase tracking-widest">
                    Your Ticket ID is: <span className="text-[#E05A00] font-mono font-extrabold">{submissionTicketId}</span>
                  </p>

                  <p className="text-slate-650 text-xs sm:text-sm font-semibold max-w-md mx-auto mt-4 leading-relaxed bg-slate-50 p-4 border rounded-2xl">
                    We have logged your request under <strong className="text-slate-900 font-black">"{formData.inquiryType}"</strong>. Our Faisalabad support agents are prepping custom schedules or evaluations for you.
                  </p>

                  <div className="w-full max-w-sm mx-auto mt-4 text-left bg-slate-50 border border-slate-200/80 p-4 rounded-2xl">
                    <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5">
                      Father's Name (Required for license paperwork)
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. Malik Muhammad Ilyas" 
                      className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#FF7112] focus:border-[#FF7112] outline-none transition text-xs font-medium bg-white text-slate-800"
                      value={formData.fatherName}
                      onChange={e => setFormData({ ...formData, fatherName: e.target.value })}
                    />
                  </div>

                  <div className="mt-8 flex flex-wrap gap-4 justify-center">
                    <button 
                      onClick={handleWhatsAppRedirect}
                      className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-md"
                    >
                      Resume On WhatsApp Instantly
                    </button>
                    
                    <button 
                      onClick={handleResetForm}
                      className="bg-slate-200 hover:bg-slate-300 text-slate-750 font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <ScrollReveal direction="up" delay={0.1}><CTABanner /></ScrollReveal>
      <Footer />
    </div>
  );
}
