import React, { useState } from 'react';
import { Mail, Eye } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { useAuth } from '../hooks/useAuth';
const templates = {
  welcome: {
    subject: '🎉 Welcome to Opener - Your Journey Starts Here!',
    preview: 'Get started with your new account',
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 32px;">Welcome to Opener! 🎸</h1>
        </div>
        <div style="padding: 40px 20px;">
          <h2 style="color: #1f2937; margin-top: 0;">You're all set!</h2>
          <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
            Thanks for joining Opener, the platform connecting independent artists with real opening opportunities. We're excited to help you find your next gig!
          </p>
          
          <div style="background: #f0f9ff; border-left: 4px solid #3b82f6; border-radius: 8px; padding: 20px; margin: 24px 0;">
            <h3 style="color: #1f2937; margin-top: 0; font-size: 18px;">🚀 Get Started in 3 Steps</h3>
            <ol style="color: #374151; line-height: 1.8; padding-left: 20px;">
              <li><strong>Complete your profile</strong> - Add your bio, genres, and music samples</li>
              <li><strong>Browse openings</strong> - Find opportunities that match your sound</li>
              <li><strong>Apply with one click</strong> - Message promoters directly, no middlemen</li>
            </ol>
          </div>

          <div style="background: #fef3c7; border-radius: 12px; padding: 20px; margin: 24px 0;">
            <p style="margin: 0; color: #92400e;"><strong>💡 Pro Tip:</strong> Artists with complete profiles (bio, audio samples, and social links) get 3x more responses from promoters!</p>
          </div>

          <a href="#" style="display: inline-block; background: #4f46e5; color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 16px;">Complete Your Profile</a>
          
          <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #e5e7eb;">
            <h3 style="color: #1f2937; font-size: 18px;">Need Help?</h3>
            <p style="color: #6b7280; font-size: 14px; line-height: 1.6;">
              Check out our <a href="#" style="color: #4f46e5;">Getting Started Guide</a> or reach out to our support team anytime.
            </p>
          </div>
        </div>
        <div style="background: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 14px;">
          <p>You're receiving this because you created an account on Opener.</p>
          <p><a href="#" style="color: #4f46e5;">Manage email preferences</a></p>
        </div>
      </div>
    `
  },
  newOpening: {
    subject: '🎸 New Opening: Support for The Midnight at The Roxy',
    preview: 'A new opening matches your preferences',
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 28px;">New Opening Opportunity</h1>
        </div>
        <div style="padding: 40px 20px;">
          <h2 style="color: #1f2937; margin-top: 0;">Opening for The Midnight</h2>
          <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
            A new opening has been posted that matches your genre preferences and location.
          </p>
          <div style="background: #f9fafb; border-radius: 12px; padding: 20px; margin: 24px 0;">
            <p style="margin: 8px 0; color: #374151;"><strong>Venue:</strong> The Roxy Theatre</p>
            <p style="margin: 8px 0; color: #374151;"><strong>Location:</strong> Los Angeles, CA</p>
            <p style="margin: 8px 0; color: #374151;"><strong>Date:</strong> March 15, 2024</p>
            <p style="margin: 8px 0; color: #374151;"><strong>Compensation:</strong> $500</p>
            <p style="margin: 8px 0; color: #374151;"><strong>Genres:</strong> Indie, Electronic, Synth-pop</p>
          </div>
          <a href="#" style="display: inline-block; background: #4f46e5; color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 16px;">View Opening</a>
        </div>
        <div style="background: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 14px;">
          <p>You're receiving this because you have email notifications enabled for new openings.</p>
          <p><a href="#" style="color: #4f46e5;">Manage notification preferences</a></p>
        </div>
      </div>
    `
  },
  applicationAccepted: {
    subject: '✅ Application Accepted: Opening for The Midnight',
    preview: 'Congratulations! Your application has been accepted',
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
        <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 40px 20px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 28px;">🎉 Application Accepted!</h1>
        </div>
        <div style="padding: 40px 20px;">
          <h2 style="color: #1f2937; margin-top: 0;">You're opening for The Midnight</h2>
          <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
            Great news! Your application to open for The Midnight at The Roxy Theatre has been accepted.
          </p>
          <div style="background: #f0fdf4; border: 2px solid #86efac; border-radius: 12px; padding: 20px; margin: 24px 0;">
            <p style="margin: 8px 0; color: #374151;"><strong>Show Date:</strong> March 15, 2024</p>
            <p style="margin: 8px 0; color: #374151;"><strong>Load-in:</strong> 5:00 PM</p>
            <p style="margin: 8px 0; color: #374151;"><strong>Soundcheck:</strong> 6:00 PM</p>
            <p style="margin: 8px 0; color: #374151;"><strong>Your Set:</strong> 8:00 PM (30 minutes)</p>
            <p style="margin: 8px 0; color: #374151;"><strong>Compensation:</strong> $500</p>
          </div>
          <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
            The promoter has sent you a message with additional details. Check your messages to coordinate logistics.
          </p>
          <a href="#" style="display: inline-block; background: #10b981; color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 16px; margin-right: 12px;">View Show Details</a>
          <a href="#" style="display: inline-block; background: #4f46e5; color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 16px;">Read Messages</a>
        </div>
        <div style="background: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 14px;">
          <p>You're receiving this because you have email notifications enabled for application updates.</p>
          <p><a href="#" style="color: #4f46e5;">Manage notification preferences</a></p>
        </div>
      </div>
    `
  },
  newMessage: {
    subject: '💬 New message from Sarah Chen',
    preview: 'You have a new message about your application',
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
        <div style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); padding: 40px 20px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 28px;">New Message</h1>
        </div>
        <div style="padding: 40px 20px;">
          <div style="display: flex; align-items: center; margin-bottom: 24px;">
            <div style="width: 48px; height: 48px; background: #dbeafe; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 16px;">
              <span style="color: #2563eb; font-weight: 600; font-size: 18px;">SC</span>
            </div>
            <div>
              <h3 style="margin: 0; color: #1f2937;">Sarah Chen</h3>
              <p style="margin: 0; color: #6b7280; font-size: 14px;">Promoter at The Roxy Theatre</p>
            </div>
          </div>
          <div style="background: #f9fafb; border-left: 4px solid #3b82f6; border-radius: 8px; padding: 20px; margin: 24px 0;">
            <p style="color: #374151; font-size: 16px; line-height: 1.6; margin: 0;">
              "Hey! Just wanted to confirm you received the show details. Looking forward to having you open for The Midnight. Let me know if you have any questions about load-in or technical requirements!"
            </p>
          </div>
          <a href="#" style="display: inline-block; background: #3b82f6; color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 16px;">Reply to Message</a>
        </div>
        <div style="background: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 14px;">
          <p>You're receiving this because you have email notifications enabled for new messages.</p>
          <p><a href="#" style="color: #4f46e5;">Manage notification preferences</a></p>
        </div>
      </div>
    `
  },
  showReminder: {
    subject: "🎤 Reminder: You're opening for The Midnight tomorrow",
    preview: 'Your show is tomorrow at The Roxy Theatre',
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
        <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 40px 20px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 28px;">🎤 Show Tomorrow!</h1>
        </div>
        <div style="padding: 40px 20px;">
          <h2 style="color: #1f2937; margin-top: 0;">Opening for The Midnight</h2>
          <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
            This is a friendly reminder that you're scheduled to perform tomorrow night.
          </p>
          <div style="background: #fffbeb; border: 2px solid #fcd34d; border-radius: 12px; padding: 20px; margin: 24px 0;">
            <p style="margin: 8px 0; color: #374151;"><strong>📅 Date:</strong> Tomorrow, March 15, 2024</p>
            <p style="margin: 8px 0; color: #374151;"><strong>📍 Venue:</strong> The Roxy Theatre, Los Angeles</p>
            <p style="margin: 8px 0; color: #374151;"><strong>🚚 Load-in:</strong> 5:00 PM</p>
            <p style="margin: 8px 0; color: #374151;"><strong>🎚️ Soundcheck:</strong> 6:00 PM</p>
            <p style="margin: 8px 0; color: #374151;"><strong>🎸 Your Set:</strong> 8:00 PM (30 minutes)</p>
          </div>
          <div style="background: #f0f9ff; border-radius: 12px; padding: 20px; margin: 24px 0;">
            <h3 style="color: #1f2937; margin-top: 0;">Quick Checklist</h3>
            <ul style="color: #374151; line-height: 1.8; padding-left: 20px;">
              <li>Confirm your setlist (30 minutes)</li>
              <li>Pack all equipment and cables</li>
              <li>Arrive by 5:00 PM for load-in</li>
              <li>Bring your stage plot if provided</li>
            </ul>
          </div>
          <a href="#" style="display: inline-block; background: #f59e0b; color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 16px;">View Show Details</a>
        </div>
        <div style="background: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 14px;">
          <p>You're receiving this because you have email notifications enabled for show reminders.</p>
          <p><a href="#" style="color: #4f46e5;">Manage notification preferences</a></p>
        </div>
      </div>
    `
  }
};
export function EmailTemplatePreview() {
  const {
    user
  } = useAuth();
  const [selectedTemplate, setSelectedTemplate] = useState<keyof typeof templates>('welcome');
  const availableTemplates = user?.type === 'artist' ? ['welcome', 'newOpening', 'applicationAccepted', 'newMessage', 'showReminder'] : ['welcome', 'newMessage'];
  return <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
          <Eye className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Email Template Previews
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          Preview what your email notifications will look like when the email
          system is enabled.
        </p>

        {/* Template Selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {availableTemplates.map(key => {
          const template = templates[key as keyof typeof templates];
          return <button key={key} onClick={() => setSelectedTemplate(key as keyof typeof templates)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${selectedTemplate === key ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'}`}>
                {key === 'welcome' && '👋 Welcome'}
                {key === 'newOpening' && '🎸 New Opening'}
                {key === 'applicationAccepted' && '✅ Accepted'}
                {key === 'newMessage' && '💬 Message'}
                {key === 'showReminder' && '🎤 Reminder'}
              </button>;
        })}
        </div>

        {/* Email Preview */}
        <div className="border-2 border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
          {/* Email Header */}
          <div className="bg-gray-50 dark:bg-gray-800 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4 text-gray-400" />
              <span className="font-medium text-gray-700 dark:text-gray-300">
                Subject:
              </span>
              <span className="text-gray-900 dark:text-white">
                {templates[selectedTemplate].subject}
              </span>
            </div>
          </div>

          {/* Email Body */}
          <div className="bg-white dark:bg-gray-900 p-4 overflow-auto max-h-[600px]" dangerouslySetInnerHTML={{
          __html: templates[selectedTemplate].html
        }} />
        </div>
      </Card>

      {/* Info */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/50 rounded-xl p-4">
        <p className="text-sm text-blue-800 dark:text-blue-200">
          <strong>Preview Only:</strong> These are mockups of what your emails
          will look like. Actual emails will be sent once a backend email
          service is configured.
        </p>
      </div>
    </div>;
}