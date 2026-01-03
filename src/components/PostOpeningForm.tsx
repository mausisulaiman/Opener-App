import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, DollarSign } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Card } from './ui/Card';
export function PostOpeningForm() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    headliner: '',
    venue: '',
    city: '',
    state: '',
    date: '',
    genre: '',
    compensation: '',
    amount: '',
    description: '',
    promoterName: '',
    promoterContact: ''
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSuccess(true);
    // Redirect after short delay
    setTimeout(() => {
      navigate('/browse');
    }, 2000);
  };
  if (success) {
    return <Card className="max-w-2xl mx-auto p-12 text-center">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Opening Posted!
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Your opening has been successfully submitted and is now live on the
          feed.
        </p>
        <Button onClick={() => navigate('/browse')}>View All Openings</Button>
      </Card>;
  }
  return <form onSubmit={handleSubmit} className="space-y-8">
      <Card className="p-6 md:p-8">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            Event Details
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Tell us about the show and who's headlining.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <Input label="Headliner / Main Act" name="headliner" required placeholder="e.g. The Black Keys" value={formData.headliner} onChange={handleChange} />
          </div>

          <div className="md:col-span-2">
            <Input label="Venue Name" name="venue" required placeholder="e.g. The Fillmore" value={formData.venue} onChange={handleChange} />
          </div>

          <div>
            <Input label="City" name="city" required placeholder="e.g. San Francisco" value={formData.city} onChange={handleChange} />
          </div>

          <div>
            <Input label="State" name="state" required placeholder="e.g. CA" value={formData.state} onChange={handleChange} />
          </div>

          <div>
            <Input label="Date" name="date" type="date" required value={formData.date} onChange={handleChange} />
          </div>

          <div>
            <Select label="Primary Genre" name="genre" required value={formData.genre} onChange={handleChange} options={[{
            value: 'rock',
            label: 'Rock'
          }, {
            value: 'indie',
            label: 'Indie'
          }, {
            value: 'pop',
            label: 'Pop'
          }, {
            value: 'folk',
            label: 'Folk'
          }, {
            value: 'electronic',
            label: 'Electronic'
          }, {
            value: 'hip hop',
            label: 'Hip Hop'
          }, {
            value: 'metal',
            label: 'Metal'
          }, {
            value: 'punk',
            label: 'Punk'
          }, {
            value: 'jazz',
            label: 'Jazz'
          }, {
            value: 'other',
            label: 'Other'
          }]} />
          </div>
        </div>
      </Card>

      <Card className="p-6 md:p-8">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            Compensation
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            What are you offering for this opening slot?
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <Select label="Compensation Type" name="compensation" required value={formData.compensation} onChange={handleChange} options={[{
            value: 'paid',
            label: 'Paid Guarantee'
          }, {
            value: 'door-split',
            label: 'Door Split'
          }, {
            value: 'exposure',
            label: 'Unpaid / Exposure'
          }]} />
          </div>

          {formData.compensation === 'paid' && <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/50 rounded-lg p-6">
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-3 flex items-center">
                <DollarSign className="w-4 h-4 mr-2 text-indigo-600 dark:text-indigo-400" />
                Guaranteed Payment Amount
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 dark:text-gray-400 text-lg">
                    $
                  </span>
                </div>
                <input type="number" name="amount" min="0" step="50" required placeholder="250" value={formData.amount} onChange={handleChange} className="block w-full pl-8 pr-4 py-3 rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-lg font-medium dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:placeholder-gray-500" />
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                Enter the guaranteed payment amount for the opening act
              </p>
            </div>}

          {formData.compensation === 'door-split' && <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/50 rounded-lg p-4">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                <strong>Door Split:</strong> The opener will receive a
                percentage of ticket sales. Specify the split details in the
                description below.
              </p>
            </div>}

          {formData.compensation === 'exposure' && <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/50 rounded-lg p-4">
              <p className="text-sm text-amber-800 dark:text-amber-300">
                <strong>Exposure Only:</strong> No monetary compensation. Great
                for building experience and audience.
              </p>
            </div>}
        </div>
      </Card>

      <Card className="p-6 md:p-8">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            Opportunity Details
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            What are you looking for in an opener?
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Description & Requirements
          </label>
          <textarea name="description" rows={6} required className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:placeholder-gray-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400" placeholder="Describe the sound you're looking for, set length, load-in time, technical requirements, etc." value={formData.description} onChange={handleChange} />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Include details like: preferred genre/style, set length, load-in
            time, technical requirements, and any special notes
          </p>
        </div>
      </Card>

      <Card className="p-6 md:p-8">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            Contact Info
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            How should artists reach you?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Input label="Promoter / Booker Name" name="promoterName" required placeholder="Your name or company" value={formData.promoterName} onChange={handleChange} />
          </div>

          <div>
            <Input label="Contact Email" name="promoterContact" type="email" required placeholder="booking@venue.com" value={formData.promoterContact} onChange={handleChange} />
          </div>
        </div>
      </Card>

      <div className="flex justify-end pt-4">
        <Button type="button" variant="ghost" className="mr-4" onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting} size="lg">
          {isSubmitting ? 'Posting...' : 'Post Opening'}
        </Button>
      </div>
    </form>;
}