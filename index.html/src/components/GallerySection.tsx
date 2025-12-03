import { useState, useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface GalleryItem {
  id: string;
  type: 'gallery' | 'project' | 'certificate';
  title: string;
  image: string;
  description?: string;
  link?: string;
}

const defaultGalleryItems: GalleryItem[] = [
  {
    id: '1',
    type: 'project',
    title: 'Test Series Platform',
    image: 'https://images.unsplash.com/photo-1569693799105-4eb645d89aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9qZWN0fGVufDF8fHx8MTc2NDc0NjcxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Online test series platform with real-time scoring and performance analytics',
    link: 'https://github.com/aryan-singh-0121/test-serise',
  },
  {
    id: '2',
    type: 'project',
    title: 'Portfolio Website',
    image: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NjQ3MDA0NzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Modern personal portfolio showcasing projects, skills, and achievements',
    link: 'https://github.com/aryan-singh-0121/Aryan-portfolio',
  },
  {
    id: '3',
    type: 'project',
    title: 'Web Development Projects',
    image: 'https://images.unsplash.com/photo-1719400471588-575b23e27bd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjB3b3Jrc3BhY2UlMjBzZXR1cHxlbnwxfHx8fDE3NjQ3MDUzNzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Collection of full-stack web development projects using modern technologies',
    link: 'https://github.com/aryan-singh-0121',
  },
  {
    id: '4',
    type: 'certificate',
    title: 'Web Development Certificate',
    image: 'https://images.unsplash.com/photo-1752937326758-f130e633b422?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZXJ0aWZpY2F0ZSUyMGFjaGlldmVtZW50fGVufDF8fHx8MTc2NDcyNzA5NHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Professional certification in modern web development',
  },
  {
    id: '5',
    type: 'gallery',
    title: 'Coding Workspace',
    image: 'https://images.unsplash.com/photo-1648260295976-de09f77ab469?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBwcm9qZWN0fGVufDF8fHx8MTc2NDY2OTkxOXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'My development workspace and setup',
  },
  {
    id: '6',
    type: 'gallery',
    title: 'Tech Stack',
    image: 'https://images.unsplash.com/photo-1583121182724-6f84970c0e77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHBvcnRmb2xpb3xlbnwxfHx8fDE3NjQ2NTA0Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Technologies and tools I work with',
  },
];

export function GallerySection() {
  const [items, setItems] = useState<GalleryItem[]>(defaultGalleryItems);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'gallery' | 'project' | 'certificate'>('all');

  useEffect(() => {
    const savedItems = localStorage.getItem('galleryItems');
    if (savedItems) {
      const parsed = JSON.parse(savedItems);
      // Merge default items with saved items
      const merged = [...defaultGalleryItems, ...parsed];
      // Remove duplicates based on id
      const unique = merged.filter((item, index, self) => 
        index === self.findIndex((t) => t.id === item.id)
      );
      setItems(unique);
    }
  }, []);

  const filteredItems = activeTab === 'all' 
    ? items 
    : items.filter(item => item.type === activeTab);

  return (
    <>
      <section id="gallery" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4">
              Gallery & Projects
            </h2>
            <p className="text-gray-300">Explore my work, projects, and achievements</p>
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex justify-center gap-4 mb-12 flex-wrap"
          >
            {(['all', 'gallery', 'project', 'certificate'] as const).map((tab, index) => (
              <motion.button
                key={tab}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50'
                    : 'bg-white/10 backdrop-blur-lg text-gray-300 hover:bg-white/20 border border-purple-500/20'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </motion.button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <div id="projects" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                onClick={() => setSelectedItem(item)}
                className="group relative bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden border border-purple-500/20 hover:border-purple-500/50 transition-all cursor-pointer"
              >
                {item.type === 'project' && (
                  <motion.div
                    initial={{ x: -100 }}
                    animate={{ x: 0 }}
                    className="absolute top-4 left-4 z-10 px-3 py-1 bg-purple-500 text-white rounded-full"
                  >
                    Project
                  </motion.div>
                )}
                {item.type === 'certificate' && (
                  <motion.div
                    initial={{ x: -100 }}
                    animate={{ x: 0 }}
                    className="absolute top-4 left-4 z-10 px-3 py-1 bg-pink-500 text-white rounded-full"
                  >
                    Certificate
                  </motion.div>
                )}
                
                <div className="aspect-video relative overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-white">Click to view details</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="text-white mb-2">{item.title}</h3>
                  {item.description && (
                    <p className="text-gray-400 line-clamp-2">{item.description}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full View Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-purple-500/50"
            >
              <div className="sticky top-0 bg-slate-900 border-b border-purple-500/20 p-4 flex justify-between items-center">
                <h3 className="text-white">{selectedItem.title}</h3>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedItem(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X size={24} />
                </motion.button>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="rounded-xl overflow-hidden">
                  <ImageWithFallback
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full object-contain max-h-[60vh]"
                  />
                </div>
                
                {selectedItem.description && (
                  <p className="text-gray-300">{selectedItem.description}</p>
                )}
                
                {selectedItem.link && (
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={selectedItem.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg shadow-purple-500/50"
                  >
                    <ExternalLink size={20} />
                    View Project
                  </motion.a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}