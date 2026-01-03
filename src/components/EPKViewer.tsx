import React, { createElement } from 'react';
import { Download, ExternalLink, Mail, Award, Calendar, Globe, Instagram, Facebook, Twitter, Music } from 'lucide-react';
import { EPK } from '../data/mockEPKs';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
interface EPKViewerProps {
  epk: EPK;
  showDownload?: boolean;
}
export function EPKViewer({
  epk,
  showDownload = true
}: EPKViewerProps) {
  const handleDownloadEPK = () => {
    // In a real app, this would generate a PDF or ZIP file
    const content = `
${epk.artistName} - Electronic Press Kit

SHORT BIO:
${epk.shortBio}

FULL BIO:
${epk.fullBio}

ACHIEVEMENTS:
${epk.achievements.map(a => `- ${a.title} (${new Date(a.date).getFullYear()}): ${a.description}`).join('\n')}

CONTACT:
Booking: ${epk.bookingEmail}
${epk.managementContact ? `Management: ${epk.managementContact}` : ''}

SOCIAL MEDIA:
${Object.entries(epk.socialLinks).map(([platform, url]) => `${platform}: ${url}`).join('\n')}
    `.trim();
    const blob = new Blob([content], {
      type: 'text/plain'
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${epk.artistName.replace(/\s+/g, '-')}-EPK.txt`;
    link.click();
  };
  const getSocialIcon = (platform: string) => {
    const icons: Record<string, React.ReactNode> = {
      website: <Globe className="w-4 h-4" />,
      instagram: <Instagram className="w-4 h-4" />,
      facebook: <Facebook className="w-4 h-4" />,
      twitter: <Twitter className="w-4 h-4" />,
      spotify: <Music className="w-4 h-4" />,
      appleMusic: <Music className="w-4 h-4" />,
      bandcamp: <Music className="w-4 h-4" />,
      soundcloud: <Music className="w-4 h-4" />,
      youtube: <Music className="w-4 h-4" />
    };
    return icons[platform] || <ExternalLink className="w-4 h-4" />;
  };
  return <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {epk.artistName}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {epk.shortBio}
          </p>
        </div>
        {showDownload && <Button onClick={handleDownloadEPK}>
            <Download className="w-4 h-4 mr-2" />
            Download EPK
          </Button>}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            EPK Views
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {epk.views}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            Downloads
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {epk.downloads}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            Press Photos
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {epk.pressPhotos.length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            Achievements
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {epk.achievements.length}
          </p>
        </Card>
      </div>

      {/* Hero Press Photo */}
      {epk.pressPhotos.find(p => p.isHero) && <Card className="overflow-hidden">
          <img src={epk.pressPhotos.find(p => p.isHero)!.url} alt={epk.artistName} className="w-full h-96 object-cover" />
          {epk.pressPhotos.find(p => p.isHero)!.caption && <div className="p-4 bg-gray-50 dark:bg-gray-800/50">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {epk.pressPhotos.find(p => p.isHero)!.caption}
                {epk.pressPhotos.find(p => p.isHero)!.photographer && <span className="ml-2 text-gray-500 dark:text-gray-500">
                    Photo by{' '}
                    {epk.pressPhotos.find(p => p.isHero)!.photographer}
                  </span>}
              </p>
            </div>}
        </Card>}

      {/* Full Bio */}
      <Card className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Biography
        </h2>
        <div className="prose dark:prose-invert max-w-none">
          {epk.fullBio.split('\n\n').map((paragraph, i) => <p key={i} className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
              {paragraph}
            </p>)}
        </div>
      </Card>

      {/* Achievements */}
      {epk.achievements.length > 0 && <Card className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <Award className="w-6 h-6 mr-2 text-yellow-500" />
            Achievements & Highlights
          </h2>
          <div className="space-y-4">
            {epk.achievements.map(achievement => <div key={achievement.id} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {achievement.description}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-500">
                    <Calendar className="w-3 h-3" />
                    <span>
                      {new Date(achievement.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>)}
          </div>
        </Card>}

      {/* Press Photos Gallery */}
      <Card className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Press Photos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {epk.pressPhotos.map(photo => <div key={photo.id} className="group relative aspect-video overflow-hidden rounded-lg">
              <img src={photo.url} alt={photo.caption || epk.artistName} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              {photo.caption && <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                  <p className="text-xs text-white">
                    {photo.caption}
                    {photo.photographer && <span className="block text-white/70 mt-1">
                        Photo by {photo.photographer}
                      </span>}
                  </p>
                </div>}
              {photo.isHero && <Badge variant="default" className="absolute top-2 left-2 bg-yellow-500 text-white border-none">
                  Hero
                </Badge>}
            </div>)}
        </div>
      </Card>

      {/* Contact & Social */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Contact
          </h2>
          <div className="space-y-3">
            <a href={`mailto:${epk.bookingEmail}`} className="flex items-center gap-3 text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              <Mail className="w-5 h-5" />
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Booking
                </p>
                <p className="font-medium">{epk.bookingEmail}</p>
              </div>
            </a>
            {epk.managementContact && <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <Mail className="w-5 h-5" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Management
                  </p>
                  <p className="font-medium">{epk.managementContact}</p>
                </div>
              </div>}
          </div>
        </Card>

        {/* Social Links */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Social Media
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(epk.socialLinks).map(([platform, url]) => <a key={platform} href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                {getSocialIcon(platform)}
                <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                  {platform.replace(/([A-Z])/g, ' $1').trim()}
                </span>
              </a>)}
          </div>
        </Card>
      </div>
    </div>;
}