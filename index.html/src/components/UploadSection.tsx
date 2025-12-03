import { useState } from 'react';
import { X, Upload, Trash2, Image, Video, Link as LinkIcon, Award } from 'lucide-react';

interface UploadSectionProps {
  onClose: () => void;
}

export function UploadSection({ onClose }: UploadSectionProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'profile' | 'gallery' | 'status' | 'links'>('profile');

  const [linkForm, setLinkForm] = useState({
    title: '',
    url: '',
    category: 'project' as 'project' | 'other',
  });

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check (in production, use proper authentication)
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password!');
    }
  };

  const handleImageUpload = (type: 'profile' | 'gallery' | 'status' | 'certificate') => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageUrl = event.target?.result as string;
          
          if (type === 'profile') {
            const profile = JSON.parse(localStorage.getItem('profile') || '{}');
            profile.profilePicture = imageUrl;
            localStorage.setItem('profile', JSON.stringify(profile));
            alert('Profile picture updated! Refresh the page to see changes.');
          } else if (type === 'gallery' || type === 'certificate') {
            const items = JSON.parse(localStorage.getItem('galleryItems') || '[]');
            const newItem = {
              id: Date.now().toString(),
              type: type === 'certificate' ? 'certificate' : 'gallery',
              title: file.name.split('.')[0],
              image: imageUrl,
              description: '',
            };
            items.push(newItem);
            localStorage.setItem('galleryItems', JSON.stringify(items));
            alert('Item uploaded! Refresh the page to see changes.');
          } else if (type === 'status') {
            const statusVideos = JSON.parse(localStorage.getItem('statusVideos') || '[]');
            statusVideos.push({
              id: Date.now().toString(),
              thumbnail: imageUrl,
              title: file.name.split('.')[0],
            });
            localStorage.setItem('statusVideos', JSON.stringify(statusVideos));
            alert('Status uploaded! Refresh the page to see changes.');
          }
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handleLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!linkForm.title || !linkForm.url) {
      alert('Please fill in all fields');
      return;
    }

    const links = JSON.parse(localStorage.getItem('projectLinks') || '[]');
    const newLink = {
      id: Date.now().toString(),
      ...linkForm,
    };
    links.push(newLink);
    localStorage.setItem('projectLinks', JSON.stringify(links));
    
    setLinkForm({ title: '', url: '', category: 'project' });
    alert('Link added! Refresh the page to see changes.');
  };

  const handleDeleteGalleryItems = () => {
    if (confirm('Are you sure you want to delete all gallery items?')) {
      localStorage.removeItem('galleryItems');
      alert('Gallery items deleted! Refresh the page to see changes.');
    }
  };

  const handleDeleteLinks = () => {
    if (confirm('Are you sure you want to delete all links?')) {
      localStorage.removeItem('projectLinks');
      alert('Links deleted! Refresh the page to see changes.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-slate-900 rounded-2xl max-w-md w-full p-8 border border-purple-500/50">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-white">Admin Login</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X size={24} />
            </button>
          </div>
          
          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label className="block text-gray-300 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 bg-white/10 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Enter admin password"
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              Login
            </button>
            <p className="text-gray-400 text-center">Default password: admin123</p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 rounded-2xl max-w-4xl w-full my-8 border border-purple-500/50">
        <div className="sticky top-0 bg-slate-900 border-b border-purple-500/20 p-6 flex justify-between items-center rounded-t-2xl">
          <h2 className="text-white">Admin Upload Panel</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 p-4 border-b border-purple-500/20 overflow-x-auto">
          {(['profile', 'gallery', 'status', 'links'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <h3 className="text-white">Profile Picture</h3>
              <button
                onClick={() => handleImageUpload('profile')}
                className="w-full p-8 border-2 border-dashed border-purple-500/50 rounded-xl hover:border-purple-500 transition-all group"
              >
                <div className="flex flex-col items-center gap-3">
                  <Upload className="text-purple-400 group-hover:text-purple-300" size={48} />
                  <p className="text-gray-300">Click to upload profile picture</p>
                </div>
              </button>
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-white">Gallery & Projects</h3>
                <button
                  onClick={handleDeleteGalleryItems}
                  className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all flex items-center gap-2"
                >
                  <Trash2 size={18} />
                  Delete All
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <button
                  onClick={() => handleImageUpload('gallery')}
                  className="p-6 border-2 border-dashed border-purple-500/50 rounded-xl hover:border-purple-500 transition-all group"
                >
                  <div className="flex flex-col items-center gap-3">
                    <Image className="text-purple-400 group-hover:text-purple-300" size={36} />
                    <p className="text-gray-300">Upload Gallery Image</p>
                  </div>
                </button>

                <button
                  onClick={() => handleImageUpload('certificate')}
                  className="p-6 border-2 border-dashed border-pink-500/50 rounded-xl hover:border-pink-500 transition-all group"
                >
                  <div className="flex flex-col items-center gap-3">
                    <Award className="text-pink-400 group-hover:text-pink-300" size={36} />
                    <p className="text-gray-300">Upload Certificate</p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'status' && (
            <div className="space-y-4">
              <h3 className="text-white">Status Videos</h3>
              <button
                onClick={() => handleImageUpload('status')}
                className="w-full p-8 border-2 border-dashed border-purple-500/50 rounded-xl hover:border-purple-500 transition-all group"
              >
                <div className="flex flex-col items-center gap-3">
                  <Video className="text-purple-400 group-hover:text-purple-300" size={48} />
                  <p className="text-gray-300">Upload Status Thumbnail</p>
                  <p className="text-gray-500">Upload thumbnail image for status video</p>
                </div>
              </button>
            </div>
          )}

          {activeTab === 'links' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-white">Project Links</h3>
                <button
                  onClick={handleDeleteLinks}
                  className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all flex items-center gap-2"
                >
                  <Trash2 size={18} />
                  Delete All
                </button>
              </div>

              <form onSubmit={handleLinkSubmit} className="bg-white/5 border border-purple-500/20 rounded-xl p-6 space-y-4">
                <div>
                  <label className="block text-gray-300 mb-2">Title</label>
                  <input
                    type="text"
                    value={linkForm.title}
                    onChange={(e) => setLinkForm({ ...linkForm, title: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Project title"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">URL</label>
                  <input
                    type="url"
                    value={linkForm.url}
                    onChange={(e) => setLinkForm({ ...linkForm, url: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Category</label>
                  <select
                    value={linkForm.category}
                    onChange={(e) => setLinkForm({ ...linkForm, category: e.target.value as 'project' | 'other' })}
                    className="w-full px-4 py-2 bg-white/10 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="project">Project</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
                >
                  <LinkIcon size={20} />
                  Add Link
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
