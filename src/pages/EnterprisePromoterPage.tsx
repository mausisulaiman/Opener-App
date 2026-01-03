import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building2, Network, Palette, CheckCircle2, Zap, Users, BarChart3, Shield, Sparkles, Mail } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { ENTERPRISE_PROMOTER_PLANS } from '../hooks/useSubscription';
export function EnterprisePromoterPage() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    company: '',
    venues: '',
    plan: 'venue_network',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-900 dark:from-black dark:via-purple-950 dark:to-black overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <Link to="/pricing" className="inline-flex items-center text-sm text-indigo-200 hover:text-white mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Pricing
            </Link>

            <div className="max-w-3xl">
              <Badge className="bg-indigo-500/20 text-indigo-200 border-indigo-400/30 mb-6">
                Enterprise Solutions
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                Scale Your Venue Network
              </h1>
              <p className="text-xl text-indigo-100 mb-8 leading-relaxed">
                Purpose-built solutions for venue chains, booking networks, and
                large-scale promoters. Manage unlimited venues with
                enterprise-grade tools and white-label options.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({
                behavior: 'smooth'
              })} className="bg-white text-indigo-900 hover:bg-gray-100 border-none shadow-lg">
                  Schedule Demo
                  <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => document.getElementById('plans')?.scrollIntoView({
                behavior: 'smooth'
              })} className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm">
                  View Plans
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="py-12 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                  500+
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Venues Managed
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                  99.9%
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Uptime SLA
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold text-pink-600 dark:text-pink-400 mb-2">
                  50K+
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Shows Booked
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                  24/7
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Support
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Enterprise Plans */}
        <section id="plans" className="py-24 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Enterprise Plans
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Choose the solution that scales with your business
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {ENTERPRISE_PROMOTER_PLANS.map(plan => <Card key={plan.id} className="p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full -mr-16 -mt-16" />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                          {plan.name}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          {plan.description}
                        </p>
                      </div>
                      {plan.id === 'venue_network' && <Network className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />}
                      {plan.id === 'white_label' && <Palette className="w-12 h-12 text-purple-600 dark:text-purple-400" />}
                    </div>

                    <div className="mb-6">
                      {plan.contactSales ? <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                            Starting at
                          </p>
                          <p className="text-4xl font-bold text-gray-900 dark:text-white mb-1">
                            ${plan.priceMonthly.toLocaleString()}
                            <span className="text-lg text-gray-500 dark:text-gray-400">
                              /mo
                            </span>
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Custom pricing available
                          </p>
                        </div> : <div>
                          <p className="text-4xl font-bold text-gray-900 dark:text-white mb-1">
                            ${plan.priceMonthly.toLocaleString()}
                            <span className="text-lg text-gray-500 dark:text-gray-400">
                              /mo
                            </span>
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Billed annually
                          </p>
                        </div>}
                    </div>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, i) => <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            {feature.text}
                          </span>
                        </li>)}
                    </ul>

                    <Button fullWidth onClick={() => {
                  setContactForm(prev => ({
                    ...prev,
                    plan: plan.id
                  }));
                  document.getElementById('contact')?.scrollIntoView({
                    behavior: 'smooth'
                  });
                }} className={plan.id === 'white_label' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none' : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none'}>
                      {plan.contactSales ? 'Contact Sales' : 'Schedule Demo'}
                    </Button>
                  </div>
                </Card>)}
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-24 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Enterprise Features
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Everything you need to manage a venue network at scale
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="p-6">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Unlimited Venues
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Manage all your venues from one centralized dashboard. No
                  limits on locations or team members.
                </p>
              </Card>

              <Card className="p-6">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Network Analytics
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Cross-venue insights, revenue optimization, and performance
                  benchmarking across your entire network.
                </p>
              </Card>

              <Card className="p-6">
                <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Shared Artist Database
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Network-wide artist profiles with performance history,
                  ratings, and booking preferences.
                </p>
              </Card>

              <Card className="p-6">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Bulk Operations
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Schedule shows across multiple venues, send bulk messages, and
                  manage operations at scale.
                </p>
              </Card>

              <Card className="p-6">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Enterprise Security
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  SOC 2 compliance, SSO, role-based access control, and advanced
                  security features.
                </p>
              </Card>

              <Card className="p-6">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Custom Branding
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  White-label the entire platform with your brand, logo, colors,
                  and custom domain.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="py-24 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Let's Talk About Your Needs
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Schedule a demo or get a custom quote for your venue network
              </p>
            </div>

            {submitted ? <Card className="p-12 text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Thanks for reaching out!
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Our enterprise team will contact you within 24 hours to
                  discuss your needs.
                </p>
                <Button onClick={() => setSubmitted(false)} variant="outline">
                  Submit Another Request
                </Button>
              </Card> : <Card className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="Full Name" required value={contactForm.name} onChange={e => setContactForm(prev => ({
                  ...prev,
                  name: e.target.value
                }))} />
                    <Input label="Email" type="email" required value={contactForm.email} onChange={e => setContactForm(prev => ({
                  ...prev,
                  email: e.target.value
                }))} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="Company Name" required value={contactForm.company} onChange={e => setContactForm(prev => ({
                  ...prev,
                  company: e.target.value
                }))} />
                    <Input label="Number of Venues" required value={contactForm.venues} onChange={e => setContactForm(prev => ({
                  ...prev,
                  venues: e.target.value
                }))} />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Interested In
                    </label>
                    <select value={contactForm.plan} onChange={e => setContactForm(prev => ({
                  ...prev,
                  plan: e.target.value
                }))} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500">
                      <option value="venue_network">
                        Venue Network ($999/mo)
                      </option>
                      <option value="white_label">
                        White-Label Solution ($2,500/mo)
                      </option>
                      <option value="custom">Custom Solution</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Tell us about your needs
                    </label>
                    <textarea value={contactForm.message} onChange={e => setContactForm(prev => ({
                  ...prev,
                  message: e.target.value
                }))} rows={4} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500" placeholder="Number of shows per month, specific requirements, integration needs..." />
                  </div>

                  <Button type="submit" fullWidth size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
                    <Mail className="w-5 h-5 mr-2" />
                    Request Demo & Quote
                  </Button>
                </form>
              </Card>}
          </div>
        </section>
      </main>

      <Footer />
    </div>;
}