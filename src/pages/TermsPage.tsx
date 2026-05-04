import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
export function TermsPage() {
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Terms of Service
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
          Last updated: January 2024
        </p>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Welcome to Opener. By using our platform, you agree to these Terms
            of Service. Please read them carefully.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            Acceptance of Terms
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            By accessing or using Opener, you agree to be bound by these Terms
            of Service and all applicable laws and regulations. If you do not
            agree with any of these terms, you are prohibited from using this
            platform.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            User Accounts
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            When you create an account, you agree to:
          </p>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 mb-6">
            <li>Provide accurate and complete information</li>
            <li>Maintain the security of your account credentials</li>
            <li>Accept responsibility for all activities under your account</li>
            <li>Notify us immediately of any unauthorized use</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            User Conduct
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            You agree not to:
          </p>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 mb-6">
            <li>Post false, misleading, or fraudulent content</li>
            <li>Harass, abuse, or harm other users</li>
            <li>Violate any applicable laws or regulations</li>
            <li>Attempt to gain unauthorized access to the platform</li>
            <li>
              Use the platform for any commercial purpose without permission
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            Content Ownership
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            You retain ownership of all content you post on Opener. By posting
            content, you grant us a license to display and distribute that
            content on the platform. You represent that you have all necessary
            rights to the content you post.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            Bookings and Payments
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Opener facilitates connections between artists and promoters but is
            not a party to any booking agreements or payment arrangements. All
            terms, including compensation and cancellation policies, are
            negotiated directly between users.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            Limitation of Liability
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Opener is provided "as is" without warranties of any kind. We are
            not liable for any damages arising from your use of the platform,
            including disputes between users.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            Contact Us
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            If you have questions about these Terms, please contact us at{' '}
            <a href="mailto:legal@opener.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">
              legal@opener.com
            </a>
          </p>
        </div>
      </main>

      <Footer />
    </div>;
}