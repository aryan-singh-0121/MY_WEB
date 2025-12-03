import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { GallerySection } from './components/GallerySection';
import { LinksSection } from './components/LinksSection';
import { SocialMedia } from './components/SocialMedia';
import { AIAssistant } from './components/AIAssistant';
import { UploadSection } from './components/UploadSection';
import { NetworkStatus } from './components/NetworkStatus';

export default function App() {
  const [showUpload, setShowUpload] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <NetworkStatus />
      <Navigation onUploadClick={() => setShowUpload(true)} />
      
      <main className="relative">
        <Hero />
        <GallerySection />
        <LinksSection />
        <SocialMedia />
      </main>

      {/* AI Assistant Floating Button */}
      <AIAssistant />

      {/* Admin Upload Modal */}
      {showUpload && <UploadSection onClose={() => setShowUpload(false)} />}

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-lg border-t border-purple-500/20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <p className="text-gray-400">
              &copy; {new Date().getFullYear()} Aryan Singh. All rights reserved.
            </p>
            <div className="flex justify-center gap-6">
              <a href="https://github.com/aryan-singh-0121" className="text-gray-400 hover:text-purple-400 transition-colors">
                GitHub
              </a>
              <a href="https://www.instagram.com/_aryan_singh0121/" className="text-gray-400 hover:text-purple-400 transition-colors">
                Instagram
              </a>
              <a href="https://www.linkedin.com/in/aryan-raj-3064a0395/" className="text-gray-400 hover:text-purple-400 transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}