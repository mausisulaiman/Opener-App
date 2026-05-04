import React, { useEffect, useState } from 'react';
export interface DocSection {
  id: string;
  title: string;
  category: 'api' | 'user-guide' | 'tutorial' | 'troubleshooting' | 'release-notes';
  content: string;
  lastUpdated: Date;
  views: number;
  helpful: number;
  notHelpful: number;
}
export interface VideoTutorial {
  id: string;
  title: string;
  description: string;
  duration: number; // seconds
  thumbnail: string;
  videoUrl: string;
  category: 'getting-started' | 'features' | 'advanced' | 'tips';
  views: number;
  likes: number;
  transcript?: string;
}
export interface TroubleshootingIssue {
  id: string;
  title: string;
  problem: string;
  solution: string;
  category: 'account' | 'technical' | 'billing' | 'features';
  severity: 'low' | 'medium' | 'high';
  views: number;
  resolved: number;
}
export interface ReleaseNote {
  id: string;
  version: string;
  date: Date;
  type: 'major' | 'minor' | 'patch';
  features: string[];
  improvements: string[];
  bugFixes: string[];
  breaking?: string[];
}
export interface APIEndpointDoc {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  endpoint: string;
  description: string;
  authentication: boolean;
  parameters?: {
    name: string;
    type: string;
    required: boolean;
    description: string;
    example: any;
  }[];
  requestBody?: {
    type: string;
    example: any;
  };
  responses: {
    code: number;
    description: string;
    example: any;
  }[];
  codeExamples: {
    language: string;
    code: string;
  }[];
}
export function useDocumentation() {
  const [docs, setDocs] = useState<DocSection[]>([]);
  const [videos, setVideos] = useState<VideoTutorial[]>([]);
  const [troubleshooting, setTroubleshooting] = useState<TroubleshootingIssue[]>([]);
  const [releaseNotes, setReleaseNotes] = useState<ReleaseNote[]>([]);
  const [apiDocs, setApiDocs] = useState<APIEndpointDoc[]>([]);
  useEffect(() => {
    loadDocumentation();
  }, []);
  const loadDocumentation = () => {
    // Load user guides
    const mockDocs: DocSection[] = [{
      id: 'doc-1',
      title: 'Getting Started with Opener',
      category: 'user-guide',
      content: `# Getting Started with Opener

Welcome to Opener! This guide will help you get up and running in minutes.

## Step 1: Create Your Account
Sign up with your email or connect with Google/Spotify for faster onboarding.

## Step 2: Complete Your Profile
- Add your artist name and bio
- Upload profile and cover photos
- List your genres and influences
- Add links to your music and social media

## Step 3: Browse Openings
- Use filters to find relevant opportunities
- Save interesting openings for later
- Apply directly through the platform

## Step 4: Submit Applications
- Attach your EPK and demo tracks
- Write a personalized message
- Track your application status

## Tips for Success
- Complete your profile 100%
- Respond quickly to messages
- Be professional and courteous
- Follow up after shows`,
      lastUpdated: new Date('2024-03-01'),
      views: 5420,
      helpful: 487,
      notHelpful: 23
    }, {
      id: 'doc-2',
      title: 'How to Post an Opening',
      category: 'user-guide',
      content: `# How to Post an Opening

Learn how to create compelling opening opportunities that attract quality artists.

## Creating Your First Opening

1. **Click "Post Opening"** from your dashboard
2. **Fill in the details:**
   - Show date and time
   - Venue information
   - Compensation details
   - Genre preferences
   - Technical requirements

3. **Set Application Requirements:**
   - EPK required?
   - Demo tracks needed?
   - Minimum experience level
   - Geographic restrictions

4. **Review and Publish**
   - Preview your listing
   - Set application deadline
   - Publish to go live

## Best Practices

- Be clear about compensation
- Provide detailed venue information
- Respond to applications promptly
- Update status when filled`,
      lastUpdated: new Date('2024-03-05'),
      views: 3210,
      helpful: 298,
      notHelpful: 12
    }];
    setDocs(mockDocs);
    // Load video tutorials
    const mockVideos: VideoTutorial[] = [{
      id: 'video-1',
      title: 'Welcome to Opener - Platform Overview',
      description: 'A comprehensive introduction to Opener and how it works for both artists and promoters.',
      duration: 180,
      thumbnail: '/thumbnails/welcome.jpg',
      videoUrl: '/videos/welcome.mp4',
      category: 'getting-started',
      views: 12450,
      likes: 1120,
      transcript: 'Welcome to Opener, the platform connecting artists with opening opportunities...'
    }, {
      id: 'video-2',
      title: 'Creating Your Perfect Artist Profile',
      description: 'Learn how to build a compelling profile that gets you noticed by promoters.',
      duration: 240,
      thumbnail: '/thumbnails/profile.jpg',
      videoUrl: '/videos/profile.mp4',
      category: 'getting-started',
      views: 8920,
      likes: 845
    }, {
      id: 'video-3',
      title: 'Advanced Search Filters',
      description: 'Master the search filters to find the perfect openings for your sound.',
      duration: 150,
      thumbnail: '/thumbnails/search.jpg',
      videoUrl: '/videos/search.mp4',
      category: 'features',
      views: 5430,
      likes: 512
    }, {
      id: 'video-4',
      title: 'Messaging Best Practices',
      description: 'Tips for professional communication that leads to bookings.',
      duration: 120,
      thumbnail: '/thumbnails/messaging.jpg',
      videoUrl: '/videos/messaging.mp4',
      category: 'tips',
      views: 4210,
      likes: 398
    }];
    setVideos(mockVideos);
    // Load troubleshooting
    const mockTroubleshooting: TroubleshootingIssue[] = [{
      id: 'issue-1',
      title: 'Cannot log in to my account',
      problem: "I'm entering my correct email and password but getting an error message.",
      solution: `Try these steps:

1. **Clear your browser cache and cookies**
   - Chrome: Settings > Privacy > Clear browsing data
   - Safari: Preferences > Privacy > Manage Website Data

2. **Reset your password**
   - Click "Forgot Password" on the login page
   - Check your email for reset link
   - Create a new strong password

3. **Check for typos**
   - Email addresses are case-sensitive
   - Ensure no extra spaces

4. **Try a different browser**
   - Sometimes browser extensions can interfere

5. **Contact support**
   - If none of the above work, reach out to support@opener.app`,
      category: 'account',
      severity: 'high',
      views: 2340,
      resolved: 2180
    }, {
      id: 'issue-2',
      title: 'Application not showing up',
      problem: "I submitted an application but it's not appearing in my dashboard.",
      solution: `This usually happens for one of these reasons:

1. **Application still processing**
   - Wait 5-10 minutes for the system to process
   - Refresh your dashboard

2. **Check your "Sent Applications" tab**
   - Applications appear under "Sent" not "Drafts"
   - Use the filter to show all statuses

3. **Verify submission**
   - Check your email for confirmation
   - Look for "Application Submitted" notification

4. **Network issue during submission**
   - Try submitting again
   - Check your internet connection

If the issue persists, contact support with your application ID.`,
      category: 'technical',
      severity: 'medium',
      views: 1890,
      resolved: 1750
    }, {
      id: 'issue-3',
      title: 'Payment not processing',
      problem: 'My payment method is being declined when upgrading to Pro.',
      solution: `Common payment issues and solutions:

1. **Verify card details**
   - Check card number, expiry, and CVV
   - Ensure billing address matches card

2. **Insufficient funds**
   - Check your account balance
   - Contact your bank

3. **International cards**
   - Some banks block international transactions
   - Enable international purchases

4. **Try a different payment method**
   - Use PayPal as alternative
   - Try a different credit card

5. **Contact your bank**
   - They may have flagged the transaction
   - Authorize the charge

Still having issues? Email billing@opener.app`,
      category: 'billing',
      severity: 'high',
      views: 1560,
      resolved: 1420
    }];
    setTroubleshooting(mockTroubleshooting);
    // Load release notes
    const mockReleaseNotes: ReleaseNote[] = [{
      id: 'release-1',
      version: '2.5.0',
      date: new Date('2024-03-15'),
      type: 'minor',
      features: ['Enhanced messaging with file sharing and read receipts', 'Video tutorials integrated into help center', 'Advanced search filters with saved searches', 'Mobile app improvements for iOS and Android'],
      improvements: ['Faster page load times (40% improvement)', 'Better mobile responsiveness', 'Improved notification system', 'Enhanced accessibility features'],
      bugFixes: ['Fixed issue with profile photo uploads', 'Resolved calendar sync problems', 'Fixed payment processing edge cases', 'Corrected timezone display issues']
    }, {
      id: 'release-2',
      version: '2.4.0',
      date: new Date('2024-02-01'),
      type: 'minor',
      features: ['Two-factor authentication for enhanced security', 'OAuth 2.0 integration with Spotify and Google', 'API rate limiting and monitoring', 'Compliance dashboard (GDPR, SOC 2)'],
      improvements: ['Enhanced security measures', 'Better API documentation', 'Improved developer portal', 'Faster search results'],
      bugFixes: ['Fixed login redirect issues', 'Resolved email notification delays', 'Corrected application status updates']
    }, {
      id: 'release-3',
      version: '2.3.0',
      date: new Date('2024-01-15'),
      type: 'major',
      features: ['AI-powered matching algorithm', 'Smart recommendations based on preferences', 'Automated backup system', 'Infrastructure monitoring dashboard'],
      improvements: ['Machine learning for better matches', 'Predictive analytics for promoters', 'Enhanced data security', 'Better performance monitoring'],
      bugFixes: ['Fixed search filter persistence', 'Resolved message threading issues', 'Corrected analytics calculations'],
      breaking: ['API v1 deprecated (use v2)', 'Old webhook format no longer supported']
    }];
    setReleaseNotes(mockReleaseNotes);
    // Load API docs
    const mockApiDocs: APIEndpointDoc[] = [{
      method: 'GET',
      endpoint: '/api/v2/openings',
      description: 'Retrieve a list of openings with optional filters',
      authentication: true,
      parameters: [{
        name: 'genre',
        type: 'string',
        required: false,
        description: 'Filter by genre (e.g., "Rock", "Jazz")',
        example: 'Rock'
      }, {
        name: 'location',
        type: 'string',
        required: false,
        description: 'Filter by city or region',
        example: 'New York'
      }, {
        name: 'date_from',
        type: 'string',
        required: false,
        description: 'Start date (ISO 8601 format)',
        example: '2024-04-01'
      }, {
        name: 'limit',
        type: 'number',
        required: false,
        description: 'Number of results (max 100)',
        example: 20
      }],
      responses: [{
        code: 200,
        description: 'Success',
        example: {
          data: [{
            id: 'opening-123',
            title: 'Opening for Indie Rock Band',
            venue: 'The Roxy',
            date: '2024-06-15',
            compensation: 500,
            genre: ['Rock', 'Indie']
          }],
          pagination: {
            total: 150,
            limit: 20,
            offset: 0,
            hasMore: true
          }
        }
      }, {
        code: 401,
        description: 'Unauthorized',
        example: {
          error: 'Invalid API key',
          code: 'UNAUTHORIZED'
        }
      }],
      codeExamples: [{
        language: 'curl',
        code: `curl -X GET "https://api.opener.app/v2/openings?genre=Rock&limit=20" \\
  -H "Authorization: Bearer YOUR_API_KEY"`
      }, {
        language: 'javascript',
        code: `const response = await fetch('https://api.opener.app/v2/openings?genre=Rock&limit=20', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
});
const data = await response.json();`
      }, {
        language: 'python',
        code: `import requests

response = requests.get(
    'https://api.opener.app/v2/openings',
    params={'genre': 'Rock', 'limit': 20},
    headers={'Authorization': 'Bearer YOUR_API_KEY'}
)
data = response.json()`
      }]
    }];
    setApiDocs(mockApiDocs);
  };
  const markHelpful = (docId: string, helpful: boolean) => {
    setDocs(prev => prev.map(doc => doc.id === docId ? {
      ...doc,
      helpful: helpful ? doc.helpful + 1 : doc.helpful,
      notHelpful: !helpful ? doc.notHelpful + 1 : doc.notHelpful
    } : doc));
  };
  const searchDocs = (query: string): DocSection[] => {
    const lowerQuery = query.toLowerCase();
    return docs.filter(doc => doc.title.toLowerCase().includes(lowerQuery) || doc.content.toLowerCase().includes(lowerQuery));
  };
  const searchVideos = (query: string): VideoTutorial[] => {
    const lowerQuery = query.toLowerCase();
    return videos.filter(video => video.title.toLowerCase().includes(lowerQuery) || video.description.toLowerCase().includes(lowerQuery));
  };
  return {
    docs,
    videos,
    troubleshooting,
    releaseNotes,
    apiDocs,
    markHelpful,
    searchDocs,
    searchVideos
  };
}