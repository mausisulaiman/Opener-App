import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
export function PrivacyPolicyPage() {
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
          Last updated: January 2024
        </p>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            At Opener, we take your privacy seriously. This Privacy Policy
            explains how we collect, use, and protect your personal information
            when you use our platform.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            Information We Collect
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            We collect information you provide directly to us, including:
          </p>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 mb-6">
            <li>Account information (name, email, password)</li>
            <li>Profile information (bio, genres, location, social links)</li>
            <li>Music samples and media you upload</li>
            <li>Messages and communications on the platform</li>
            <li>Application and booking information</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            How We Use Your Information
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 mb-6">
            <li>Provide and improve our services</li>
            <li>Connect artists with promoters and vice versa</li>
            <li>Send you notifications about applications and messages</li>
            <li>Respond to your requests and support inquiries</li>
            <li>Prevent fraud and ensure platform security</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            Information Sharing
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            We do not sell your personal information. We share your information
            only:
          </p>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 mb-6">
            <li>
              With other users as necessary for the service (e.g., when you
              apply to an opening)
            </li>
            <li>With service providers who help us operate the platform</li>
            <li>When required by law or to protect our rights</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            Your Rights
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            You have the right to access, update, or delete your personal
            information at any time. You can manage your account settings or
            contact us at privacy@opener.com for assistance.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            Contact Us
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            If you have questions about this Privacy Policy, please contact us
            at{' '}
            <a href="mailto:privacy@opener.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">
              privacy@opener.com
            </a>
          </p>
        </div>
      </main>

      <Footer />
    </div>;
}