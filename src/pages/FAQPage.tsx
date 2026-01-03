import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
interface FAQItemProps {
  question: string;
  answer: string;
}
function FAQItem({
  question,
  answer
}: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  return <Card className="p-6">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between text-left">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white pr-4">
          {question}
        </h3>
        <ChevronDown className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'transform rotate-180' : ''}`} />
      </button>
      {isOpen && <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
          {answer}
        </p>}
    </Card>;
}
export function FAQPage() {
  const artistFAQs = [{
    question: 'How do I create an artist profile?',
    answer: 'Sign up for an account, select "Artist" as your account type, and complete your profile with your band name, bio, genres, location, and music samples. The more complete your profile, the better your chances of getting booked.'
  }, {
    question: 'Is Opener free for artists?',
    answer: "Yes! Opener is completely free for artists. We don't charge any fees, commissions, or subscriptions. You keep 100% of what you earn from your performances."
  }, {
    question: 'How do I apply to openings?',
    answer: 'Browse available openings, click on any that interest you, and hit the "Apply" button. Your profile will be sent to the promoter, and you can message them directly to discuss details.'
  }, {
    question: 'What if I get accepted for an opening?',
    answer: "You'll receive a notification and can message the promoter to confirm details like load-in time, set length, technical requirements, and payment. All communication happens directly on the platform."
  }, {
    question: 'Can I cancel after being accepted?',
    answer: "While you can cancel, we strongly discourage it as it affects your reputation on the platform. Only apply to shows you're committed to performing. Emergency cancellations should be communicated immediately to the promoter."
  }];
  const promoterFAQs = [{
    question: 'How much does it cost to post an opening?',
    answer: 'Opener is free to use for promoters. There are no listing fees, commissions, or hidden charges. Post as many openings as you need at no cost.'
  }, {
    question: 'How do I post an opening?',
    answer: 'Click "Post Opening" in the header, fill out the details about your show (headliner, venue, date, compensation, requirements), and publish. Artists can immediately start applying.'
  }, {
    question: 'How do I review applications?',
    answer: 'Go to your dashboard and click on any opening to see all applications. You can view artist profiles, listen to their music, read their bios, and message them directly to discuss details.'
  }, {
    question: 'Can I search for artists proactively?',
    answer: 'Yes! Use the Browse page to search for artists by genre, location, and other criteria. You can view their profiles and reach out directly to invite them to apply for your openings.'
  }, {
    question: 'What if an artist cancels?',
    answer: "If an artist cancels, you'll be notified immediately. You can then review other applications or post a new opening. Repeated cancellations affect an artist's reputation on the platform."
  }];
  const generalFAQs = [{
    question: 'How does payment work?',
    answer: "Payment terms are negotiated directly between artists and promoters. Opener doesn't handle payments—we simply facilitate the connection. Common arrangements include guaranteed payment, door split, or exposure opportunities."
  }, {
    question: 'Is my information secure?',
    answer: 'Yes. We take privacy and security seriously. Your personal information is encrypted and never shared with third parties. You control what information is visible on your public profile.'
  }, {
    question: 'Can I use Opener on mobile?',
    answer: "Absolutely! Opener works great on mobile browsers. We're also working on dedicated iOS and Android apps coming soon."
  }, {
    question: 'How do I report inappropriate behavior?',
    answer: 'If you encounter spam, harassment, or other inappropriate behavior, please contact our support team immediately at support@opener.com. We take all reports seriously and will investigate promptly.'
  }, {
    question: 'Can I delete my account?',
    answer: 'Yes, you can delete your account at any time from your Settings page. This will permanently remove your profile and all associated data from our platform.'
  }];
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Home
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Everything you need to know about using Opener
          </p>
        </div>

        {/* For Artists */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            For Artists
          </h2>
          <div className="space-y-4">
            {artistFAQs.map((faq, index) => <FAQItem key={index} question={faq.question} answer={faq.answer} />)}
          </div>
        </div>

        {/* For Promoters */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            For Promoters
          </h2>
          <div className="space-y-4">
            {promoterFAQs.map((faq, index) => <FAQItem key={index} question={faq.question} answer={faq.answer} />)}
          </div>
        </div>

        {/* General */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            General
          </h2>
          <div className="space-y-4">
            {generalFAQs.map((faq, index) => <FAQItem key={index} question={faq.question} answer={faq.answer} />)}
          </div>
        </div>

        {/* Contact Support */}
        <Card className="p-8 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border-indigo-100 dark:border-indigo-900/50 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Our support team is here to help. Reach out anytime.
          </p>
          <a href="mailto:support@opener.com" className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
            Contact Support
          </a>
        </Card>
      </main>

      <Footer />
    </div>;
}