import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, AlertCircle, Eye, Upload, X, Camera, User } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { LocationInput } from '../components/ui/LocationInput';
import { Card } from '../components/ui/Card';
import { useAuth } from '../hooks/useAuth';
export function ProfileEditPage() {
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    bandName: user?.bandName || '',
    bio: user?.bio || '',
    genres: user?.genres?.join(', ') || '',
    location: user?.location || '',
    spotify: user?.socialLinks?.spotify || '',
    soundcloud: user?.socialLinks?.soundcloud || '',
    bandcamp: user?.socialLinks?.bandcamp || '',
    instagram: user?.socialLinks?.instagram || '',
    youtube: user?.socialLinks?.youtube || '',
    website: user?.socialLinks?.website || ''
  });
  const [profilePhoto, setProfilePhoto] = useState<string | null>(user?.avatar || null);
  const [isSaving, setIsSaving] = useState(false);
  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size must be less than 5MB');
        return;
      }
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleRemovePhoto = () => {
    setProfilePhoto(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  const handleSave = async () => {
    setIsSaving(true);
    // Simulate save delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    // In a real app, this would save to backend
    console.log('Saving profile:', {
      ...formData,
      avatar: profilePhoto
    });
    setIsSaving(false);
    navigate('/dashboard');
  };
  const handlePreview = () => {
    if (user) {
      navigate(`/applicant/${user.id}`);
    }
  };
  if (!user || user.type !== 'artist') {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Access Denied
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              This page is only available for artist accounts.
            </p>
            <Link to="/dashboard">
              <Button>Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Edit Your Artist Profile
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            This information will be visible to promoters when you apply to
            openings
          </p>
        </div>

        {/* Public Profile Notice */}
        <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/50 rounded-xl p-4 mb-8 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-indigo-800 dark:text-indigo-200 font-medium">
              Your profile is public
            </p>
            <p className="text-sm text-indigo-700 dark:text-indigo-300 mt-1">
              Promoters will see this information when reviewing your
              applications. Make sure to showcase your best work and keep it
              professional.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Profile Photo */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Profile Photo
            </h2>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative group">
                {profilePhoto ? <img src={profilePhoto} alt="Profile" className="w-32 h-32 rounded-2xl object-cover border-4 border-white dark:border-gray-800 shadow-lg" /> : <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-lg">
                    <User className="w-16 h-16 text-white" />
                  </div>}

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Camera className="w-8 h-8 text-white" />
                </div>
              </div>

              <div className="flex-1 space-y-3">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Upload a professional photo of yourself or your band. This
                  will be visible on your profile.
                </p>

                <div className="flex flex-wrap gap-3">
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />

                  <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    {profilePhoto ? 'Change Photo' : 'Upload Photo'}
                  </Button>

                  {profilePhoto && <Button variant="ghost" size="sm" onClick={handleRemovePhoto} className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20">
                      <X className="w-4 h-4 mr-2" />
                      Remove
                    </Button>}
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  JPG, PNG or GIF. Max size 5MB. Recommended: 400x400px or
                  larger.
                </p>
              </div>
            </div>
          </Card>

          {/* Basic Information */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Basic Information
            </h2>
            <div className="space-y-4">
              <Input label="Band/Artist Name *" placeholder="e.g., Neon Horizon" value={formData.bandName} onChange={e => handleChange('bandName', e.target.value)} />

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Bio *
                </label>
                <textarea value={formData.bio} onChange={e => handleChange('bio', e.target.value)} placeholder="Tell promoters about your band, your sound, and your live performance experience..." rows={6} className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors" />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {formData.bio.length} / 500 characters (minimum 50
                  recommended)
                </p>
              </div>

              <Input label="Genres *" placeholder="e.g., Indie Rock, Alternative, Dream Pop" value={formData.genres} onChange={e => handleChange('genres', e.target.value)} helperText="Separate multiple genres with commas" />

              <LocationInput label="Location" placeholder="e.g., Los Angeles, CA" value={formData.location} onChange={value => handleChange('location', value)} helperText="Start typing to see suggestions" />
            </div>
          </Card>

          {/* Social Links */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Music & Social Links
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Add links to your music and social profiles so promoters can hear
              your sound
            </p>
            <div className="space-y-4">
              <Input label="Spotify" placeholder="https://open.spotify.com/artist/..." value={formData.spotify} onChange={e => handleChange('spotify', e.target.value)} />

              <Input label="SoundCloud" placeholder="https://soundcloud.com/..." value={formData.soundcloud} onChange={e => handleChange('soundcloud', e.target.value)} />

              <Input label="Bandcamp" placeholder="https://yourband.bandcamp.com" value={formData.bandcamp} onChange={e => handleChange('bandcamp', e.target.value)} />

              <Input label="Instagram" placeholder="https://instagram.com/..." value={formData.instagram} onChange={e => handleChange('instagram', e.target.value)} />

              <Input label="YouTube" placeholder="https://youtube.com/@..." value={formData.youtube} onChange={e => handleChange('youtube', e.target.value)} />

              <Input label="Website" placeholder="https://yourband.com" value={formData.website} onChange={e => handleChange('website', e.target.value)} />
            </div>
          </Card>

          {/* Audio Upload Section */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Audio Samples
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Upload audio files so promoters can preview your sound (coming
              soon)
            </p>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center bg-gray-50 dark:bg-gray-800/50">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Audio upload feature coming soon
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500">
                For now, add links to your music on Spotify, SoundCloud, or
                Bandcamp above
              </p>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button onClick={handleSave} disabled={isSaving || !formData.bandName || !formData.bio || !formData.genres} className="flex-1">
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save Profile'}
            </Button>
            <Button variant="outline" onClick={handlePreview} className="flex-1">
              <Eye className="w-4 h-4 mr-2" />
              Preview Profile
            </Button>
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            * Required fields
          </p>
        </div>
      </main>

      <Footer />
    </div>;
}