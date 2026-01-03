import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowRight, Music, Users, Star, Mic2, Radio, Search, MessageSquare, BarChart3, Sparkles, UserPlus, Settings } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SEO, OrganizationStructuredData, WebSiteStructuredData } from '../components/SEO';
import { useLanguage } from '../hooks/useLanguage';
// Animated feature card component
function FeatureCard({
  icon: Icon,
  title,
  description,
  delay = 0,
  gradient
}: any) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px'
  });
  return <motion.div ref={ref} initial={{
    opacity: 0,
    y: 50
  }} animate={isInView ? {
    opacity: 1,
    y: 0
  } : {
    opacity: 0,
    y: 50
  }} transition={{
    duration: 0.6,
    delay,
    ease: [0.22, 1, 0.36, 1]
  }} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-elegant border border-gray-200/50 dark:border-gray-700/50 relative overflow-hidden group hover:shadow-premium transition-all duration-500">
      {/* Subtle gradient accent on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />

      <motion.div initial={{
      scale: 0
    }} animate={isInView ? {
      scale: 1
    } : {
      scale: 0
    }} transition={{
      duration: 0.5,
      delay: delay + 0.2,
      ease: [0.34, 1.56, 0.64, 1]
    }} className={`w-14 h-14 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg relative z-10 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-7 h-7 text-white" />
      </motion.div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 relative z-10 tracking-tight">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 relative z-10 leading-relaxed">
        {description}
      </p>
    </motion.div>;
}
export function LandingPage() {
  const {
    t
  } = useLanguage();
  const heroRef = useRef(null);
  const {
    scrollYProgress
  } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.98]);
  return <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col transition-colors duration-300">
      {/* SEO Meta Tags */}
      <SEO title="Opener - Connect Artists with Opening Act Opportunities" description={t.landing.hero.subtitle} keywords="opening act, music booking, artist opportunities, live music, concert booking, music promoters, touring artists, music venues, independent artists, live shows" image="https://opener.com/og-image.jpg" type="website" />

      {/* Structured Data */}
      <OrganizationStructuredData />
      <WebSiteStructuredData />

      <Header />

      {/* Hero Section with Refined Urban Aesthetic */}
      <section ref={heroRef} className="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 dark:from-black dark:via-indigo-950 dark:to-black overflow-hidden">
        <motion.div style={{
        y: heroY
      }} className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center" />

        {/* Refined gradient orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-[10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] animate-pulse-slow" />
          <div className="absolute bottom-20 right-[10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] animate-pulse-slow" style={{
          animationDelay: '2s'
        }} />
        </div>

        {/* Subtle floating elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-20 left-[10%] text-indigo-300/30 animate-float-slow">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="absolute top-40 right-[15%] text-purple-300/30 animate-float-medium">
            <Music className="w-6 h-6" />
          </div>
          <div className="absolute bottom-32 left-[20%] text-indigo-300/20 animate-float-fast">
            <Mic2 className="w-10 h-10" />
          </div>
          <div className="absolute top-[30%] right-[25%] text-purple-200/20 animate-float-slow-delayed">
            <Radio className="w-7 h-7" />
          </div>
        </div>

        <motion.div style={{
        opacity: heroOpacity,
        scale: heroScale
      }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-36 flex flex-col items-center text-center">
          <motion.h1 initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2,
          ease: [0.22, 1, 0.36, 1]
        }} className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-[1.1]">
            {t.landing.hero.title.split('Opening Act')[0]}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400">
              Opening Act
            </span>
          </motion.h1>

          <motion.p initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.4
        }} className="text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-light">
            {t.landing.hero.subtitle}
          </motion.p>

          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.6
        }} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link to="/browse">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white border-none shadow-premium">
                {t.landing.hero.ctaPrimary}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/post">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-4 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm">
                {t.landing.hero.ctaSecondary}
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Artist Features Grid */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true,
          margin: '-100px'
        }} transition={{
          duration: 0.6
        }} className="text-center mb-20">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
              {t.landing.features.artists.split(' ')[0]}{' '}
              <span className="gradient-text-premium">
                {t.landing.features.artists.split(' ')[1]}
              </span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-light">
              Professional tools to connect with promoters and book real shows
              at real venues.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard icon={Music} title="Find Your Stage" description="Browse curated opening slots for touring acts. Filter by genre, venue size, and compensation to find opportunities that match your sound." delay={0} gradient="from-indigo-600 to-purple-600" />
            <FeatureCard icon={Users} title="Direct Connection" description="Apply instantly and message promoters directly. No agents, no fees—just transparent communication and fair opportunities." delay={0.1} gradient="from-purple-600 to-pink-600" />
            <FeatureCard icon={Star} title="Build Your Career" description="Open for established touring acts and reach hundreds of new fans. Grow your audience strategically, one professional show at a time." delay={0.2} gradient="from-pink-600 to-indigo-600" />
            <FeatureCard icon={UserPlus} title="Session Musicians" description="Connect with skilled session players for recording and live performances. Build your dream lineup for any project." delay={0.3} gradient="from-blue-600 to-indigo-600" />
          </div>
        </div>
      </section>

      {/* Promoter Features Grid */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true,
          margin: '-100px'
        }} transition={{
          duration: 0.6
        }} className="text-center mb-20">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
              {t.landing.features.promoters.split(' ')[0]}{' '}
              <span className="gradient-text-premium">
                {t.landing.features.promoters.split(' ')[1]}
              </span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-light">
              Streamline your booking process with professional tools built for
              serious venues.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard icon={Search} title="Curated Talent Pool" description="Access vetted local artists ready to perform. Review professional EPKs, listen to demos, and find acts that match your show's aesthetic." delay={0} gradient="from-indigo-600 to-blue-600" />
            <FeatureCard icon={MessageSquare} title="Efficient Communication" description="Message artists directly to discuss logistics, technical requirements, and terms. No middlemen, no delays—just professional booking." delay={0.1} gradient="from-blue-600 to-purple-600" />
            <FeatureCard icon={BarChart3} title="Professional Dashboard" description="Manage all your openings, track applications, and organize show details in one elegant interface designed for efficiency." delay={0.2} gradient="from-purple-600 to-pink-600" />
            <FeatureCard icon={Settings} title="Equipment Database" description="Access detailed specs for every venue's PA system, lighting rig, and stage dimensions. Plan your technical requirements with confidence." delay={0.3} gradient="from-green-600 to-blue-600" />
          </div>
        </div>
      </section>

      {/* Refined CTA Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          scale: 0.95
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true,
          margin: '-100px'
        }} transition={{
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1]
        }} className="bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 dark:from-black dark:via-indigo-950 dark:to-black rounded-3xl p-12 md:p-20 text-center relative overflow-hidden shadow-premium">
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10" />

            <div className="relative z-10">
              <motion.h2 initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: 0.1
            }} className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Ready to elevate your career?
              </motion.h2>
              <motion.p initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: 0.2
            }} className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto font-light">
                Join the professional platform connecting independent artists
                with real opportunities.
              </motion.p>
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: 0.3
            }}>
                <Link to="/browse">
                  <Button size="lg" variant="white" className="shadow-premium hover:shadow-2xl">
                    Browse Openings Now <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>;
}