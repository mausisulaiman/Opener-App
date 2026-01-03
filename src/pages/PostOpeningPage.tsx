import React from 'react';
import { Header } from '../components/Header';
import { PostOpeningForm } from '../components/PostOpeningForm';
import { Footer } from '../components/Footer';
export function PostOpeningPage() {
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Post an Opening
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Find the perfect local support for your upcoming show.
          </p>
        </div>

        <PostOpeningForm />
      </main>

      <Footer />
    </div>;
}