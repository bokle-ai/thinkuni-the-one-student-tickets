import React, { useRef, useEffect, useState } from 'react';
import { BarChart3, Star, Eye, LayoutDashboard, Mail, Phone, MapPin, TrendingUp, Users, CreditCard, Shield, ArrowRight } from 'lucide-react';
import Header from '../../UserPanel/shared/Header';
import Footer from '../../UserPanel/shared/Footer';

const stats = [
  { icon: <Users className="w-7 h-7 text-[#FE7A00]" />, label: '5000+', desc: 'Active Student Buyers' },
  { icon: <Star className="w-7 h-7 text-[#FE7A00]" />, label: 'Zero', desc: 'Charges for 8 Months' },
  { icon: <TrendingUp className="w-7 h-7 text-[#FE7A00]" />, label: '100+', desc: 'Campus Reach' },
  { icon: <CreditCard className="w-7 h-7 text-[#FE7A00]" />, label: '7-Day', desc: 'Fast Payments' },
];

const perks = [
  {
    icon: <BarChart3 className="w-8 h-8 text-[#FE7A00]" />,
    title: 'Targeted Student Audience',
    desc: 'Reach high-intent student buyers directly through our exclusive marketplace.'
  },
  {
    icon: <Star className="w-8 h-8 text-[#FE7A00]" />,
    title: 'Exclusive Promotions',
    desc: 'Get featured in student deals, events, and campus campaigns for maximum visibility.'
  },
  {
    icon: <LayoutDashboard className="w-8 h-8 text-[#FE7A00]" />,
    title: 'Easy Vendor Dashboard',
    desc: 'Manage your offers, sales, and performance in real time with our intuitive dashboard.'
  },
  {
    icon: <Shield className="w-8 h-8 text-[#FE7A00]" />,
    title: 'Dedicated Support',
    desc: 'Our team is here to help you succeed, every step of the way.'
  },
];

const steps = [
  {
    icon: <ArrowRight className="w-8 h-8 text-[#FE7A00]" />,
    title: 'Register as a Vendor',
    desc: 'Sign up in minutes and get instant access to your vendor dashboard.'
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-[#FE7A00]" />,
    title: 'List Your Products/Services',
    desc: 'Add your offerings and set your own prices and deals.'
  },
  {
    icon: <CreditCard className="w-8 h-8 text-[#FE7A00]" />,
    title: 'Start Selling & Get Paid',
    desc: 'Reach students, make sales, and receive fast, secure payments.'
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-[#FE7A00]" />,
    title: 'Grow with ThinkUni',
    desc: 'Leverage analytics and promotions to scale your business.'
  },
];

const faqs = [
  {
    q: 'How do I become a ThinkUni vendor?',
    a: 'Click the "Become a Vendor" button and complete the registration form. Our team will guide you through the onboarding process.'
  },
  {
    q: 'What are the charges for vendors?',
    a: 'Zero charges for the first 6 months! After that, enjoy competitive rates and transparent fees.'
  },
  {
    q: 'How quickly do I get paid?',
    a: 'Vendors receive payments every 7 days, directly to their registered bank account.'
  },
  {
    q: 'Who can I contact for support?',
    a: 'Our dedicated vendor support team is available via email and phone for all your queries.'
  },
];

const VendorPerks = () => {
  // Cursor-following light state for hero
  const heroRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  // Cursor-following light state for bottom CTA
  const ctaRef = useRef(null);
  const [ctaCursor, setCtaCursor] = useState({ x: 0, y: 0, visible: false });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const handleMove = (e) => {
      const rect = hero.getBoundingClientRect();
      setCursor({
        x: e.clientX - rect.left - 90,
        y: e.clientY - rect.top - 90,
        visible: true
      });
    };
    const handleLeave = () => setCursor((c) => ({ ...c, visible: false }));
    hero.addEventListener('mousemove', handleMove);
    hero.addEventListener('mouseleave', handleLeave);
    return () => {
      hero.removeEventListener('mousemove', handleMove);
      hero.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;
    const handleMove = (e) => {
      const rect = cta.getBoundingClientRect();
      setCtaCursor({
        x: e.clientX - rect.left - 90,
        y: e.clientY - rect.top - 90,
        visible: true
      });
    };
    const handleLeave = () => setCtaCursor((c) => ({ ...c, visible: false }));
    cta.addEventListener('mousemove', handleMove);
    cta.addEventListener('mouseleave', handleLeave);
    return () => {
      cta.removeEventListener('mousemove', handleMove);
      cta.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <>
      <Header />
      {/* Hero Section */}
      <div ref={heroRef} className="relative w-full h-[340px] sm:h-[400px] flex items-center justify-center bg-gradient-to-r from-orange-400 to-[#FE7A00] mb-10 overflow-hidden">
        {/* Cursor-following Light */}
        {cursor.visible && (
          <div
            className="hero-cursor-light"
            style={{ left: cursor.x, top: cursor.y }}
          />
        )}
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {/* Floating Icons Animation */}
          <div className="absolute top-10 left-10 animate-float delay-1000">
            <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm shadow-lg hover:bg-white/30 transition-all duration-300">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="absolute top-20 right-16 animate-pulse-scale delay-500">
            <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm shadow-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="absolute bottom-20 left-20 animate-float delay-700">
            <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm shadow-lg">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="absolute bottom-16 right-12 animate-pulse-scale delay-300">
            <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm shadow-lg">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="absolute top-32 left-1/2 animate-float delay-1500">
            <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm shadow-lg">
              <Star className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="absolute bottom-32 right-1/3 animate-pulse-scale delay-2000">
            <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-[anton] text-white mb-4 drop-shadow-lg">
            Start Selling on ThinkUni
          </h1>
          <p className="text-lg sm:text-xl text-white/90 font-medium mb-6">
            Join India's fastest-growing student marketplace and unlock exclusive vendor benefits.
          </p>
          <a href="/vendor/register" className="inline-block bg-[#FE7A00] text-white font-semibold px-8 py-3 rounded-lg shadow hover:bg-orange-600 transition text-lg">
            Become a Vendor
          </a>
        </div>
      </div>

      {/* Stats/Highlights Bar */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 mb-14 px-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow p-5 flex flex-col items-center text-center">
            {stat.icon}
            <div className="text-2xl font-bold text-[#FE7A00] mt-2">{stat.label}</div>
            <div className="text-gray-700 text-sm mt-1">{stat.desc}</div>
          </div>
        ))}
      </div>

      {/* Why Sell on ThinkUni */}
      <div className="max-w-7xl mx-auto px-4 mb-16">
        <h2 className="text-3xl font-bold text-center mb-8 text-[#ffa700]">Why Sell on ThinkUni?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {perks.map((perk, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition">
              {perk.icon}
              <h3 className="font-semibold text-lg mb-2 mt-2">{perk.title}</h3>
              <p className="text-gray-600 text-sm">{perk.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="max-w-6xl mx-auto px-4 mb-16">
        <h2 className="text-3xl font-bold text-center mb-8 text-[#ffa700]">How It Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-gray-50 rounded-xl shadow p-6 flex flex-col items-center text-center">
              {step.icon}
              <h3 className="font-semibold text-lg mb-2 mt-2">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-2xl font-bold text-center mb-6 text-[#ffa700]">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow p-4">
              <div className="font-semibold text-[#FE7A00] mb-1">{faq.q}</div>
              <div className="text-gray-700 text-sm">{faq.a}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div ref={ctaRef} className="bg-gradient-to-r from-[#ffa700]/90 to-[#FE7A00]/80 py-12 text-center relative overflow-hidden">
        {/* Cursor-following Light for CTA */}
        {ctaCursor.visible && (
          <div
            className="hero-cursor-light"
            style={{ left: ctaCursor.x, top: ctaCursor.y }}
          />
        )}
        <h2 className="text-3xl font-bold text-white mb-4">Ready to grow your business?</h2>
        <p className="text-lg text-white/90 mb-6">Join ThinkUni today and unlock your vendor potential.</p>
        <a href="/vendor/register" className="inline-block bg-white text-[#FE7A00] font-semibold px-8 py-3 rounded-lg shadow hover:bg-orange-100 transition text-lg">
          Become a Vendor
        </a>
      </div>

      {/* Contact Section */}
      <div className="bg-gray-50 p-6 rounded-xl shadow-md flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto my-12">
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-lg font-semibold text-[#FE7A00] mb-2">Contact Us</h3>
          <p className="text-gray-700 text-sm mb-1 flex items-center justify-center md:justify-start"><Mail className="w-5 h-5 mr-2 text-[#FE7A00]" /> business@thinkuni.in</p>
          <p className="text-gray-700 text-sm mb-1 flex items-center justify-center md:justify-start"><Phone className="w-5 h-5 mr-2 text-[#FE7A00]" /> +91 733 877 5083</p>
          <p className="text-gray-700 text-sm flex items-center justify-center md:justify-start"><MapPin className="w-5 h-5 mr-2 text-[#FE7A00]" /> 192, MS Koil street, Royapuram</p>
        </div>
        <div className="flex-1 text-center">
          <a href="https://www.thinkuni.in" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#FE7A00] text-white font-semibold px-6 py-2 rounded-lg shadow hover:bg-orange-600 transition">Visit Website</a>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default VendorPerks;
