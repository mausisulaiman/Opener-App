import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Music, Users, Target, Heart } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
export function AboutPage() {
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          About Opener
        </h1>

        <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Opener is the platform connecting independent artists with real
            opening act opportunities. We believe in removing barriers between
            talent and stages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Our Mission
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              To democratize live music by connecting independent artists
              directly with promoters and venues, eliminating gatekeepers and
              creating real opportunities for emerging talent.
            </p>
          </Card>

          <Card className="p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Our Values
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Transparency, fairness, and community. We believe artists deserve
              direct access to opportunities without paying agent fees or
              navigating complex industry politics. We also believe in
              supporting the whole artist—mind, body, and career.
            </p>
          </Card>

          <Card className="p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
              <Music className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              For Artists
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Find opening slots for touring acts in your city. Apply directly,
              message promoters, and book shows—all without agents taking a cut
              of your earnings.
            </p>
          </Card>

          <Card className="p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              For Promoters
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Post openings and receive applications from vetted local artists.
              Review profiles, listen to demos, and communicate directly to find
              the perfect fit for your shows.
            </p>
          </Card>
        </div>

        <Card className="p-8 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border-indigo-100 dark:border-indigo-900/50">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Join the Movement
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Whether you're an artist looking for your next gig or a promoter
            seeking fresh talent, Opener is built for you. Join thousands of
            musicians and venues already using our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/signup" className="flex-1">
              <button className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                Get Started
              </button>
            </Link>
            <Link to="/browse" className="flex-1">
              <button className="w-full px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                Browse Openings
              </button>
            </Link>
          </div>
        </Card>

        <div className="mt-12 p-6 border-l-4 border-indigo-500 bg-white dark:bg-gray-800 rounded-r-lg">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center">
            <Heart className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
            We're Here for the Long Haul
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
            The music industry can be demanding. Late nights, long drives, and
            the pressure to always be "on" takes a toll. We're committed to
            building a platform that supports sustainable careers—not just quick
            gigs.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            If you or someone you know needs support, check out our{' '}
            <Link to="/community" className="text-indigo-600 dark:text-indigo-400 hover:underline">
              community resources
            </Link>{' '}
            or reach out to{' '}
            <a href="https://www.musicares.org" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline">
              MusiCares
            </a>{' '}
            (800-687-4227). Taking care of yourself isn't weakness—it's how you
            keep making music for years to come.
          </p>
        </div>
      </main>

      <Footer />
    </div>;
}