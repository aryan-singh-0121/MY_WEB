import { useState, useEffect } from 'react';
import { ExternalLink, Download } from 'lucide-react';
import { motion } from 'motion/react';

interface Link {
  id: string;
  title: string;
  url: string;
  category: 'project' | 'other';
}

const defaultLinks: Link[] = [
  {
    id: '1',
    title: 'Test Series Platform - GitHub Repository',
    url: 'https://github.com/aryan-singh-0121/test-serise',
    category: 'project',
  },
  {
    id: '2',
    title: 'Test Series - Live Demo',
    url: 'https://github.com/aryan-singh-0121/test-serise/blob/main/index.html',
    category: 'project',
  },
  {
    id: '3',
    title: 'Portfolio Repository - GitHub',
    url: 'https://github.com/aryan-singh-0121/Aryan-portfolio',
    category: 'project',
  },
  {
    id: '4',
    title: 'My GitHub Profile',
    url: 'https://github.com/aryan-singh-0121',
    category: 'project',
  },
  {
    id: '5',
    title: 'LinkedIn Profile',
    url: 'https://www.linkedin.com/in/aryan-raj-3064a0395/',
    category: 'other',
  },
];

export function LinksSection() {
  const [links, setLinks] = useState<Link[]>(defaultLinks);

  const [filter, setFilter] = useState<'all' | 'project' | 'other'>('all');

  useEffect(() => {
    const savedLinks = localStorage.getItem('projectLinks');
    if (savedLinks) {
      const parsed = JSON.parse(savedLinks);
      // Merge default links with saved links
      const merged = [...defaultLinks, ...parsed];
      // Remove duplicates based on id
      const unique = merged.filter((item, index, self) => 
        index === self.findIndex((t) => t.id === item.id)
      );
      setLinks(unique);
    }
  }, []);

  const filteredLinks = filter === 'all' 
    ? links 
    : links.filter(link => link.category === filter);

  return (
    <section id="links" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4">
            Project Links & Downloads
          </h2>
          <p className="text-gray-300">Access my projects and resources</p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-4 mb-8"
        >
          {(['all', 'project', 'other'] as const).map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full transition-all ${
                filter === category
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-white/10 backdrop-blur-lg text-gray-300 hover:bg-white/20 border border-purple-500/20'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        {/* Links Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLinks.map((link, index) => (
            <motion.a
              key={link.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg"
                >
                  {link.category === 'project' ? (
                    <ExternalLink className="text-white" size={24} />
                  ) : (
                    <Download className="text-white" size={24} />
                  )}
                </motion.div>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full">
                  {link.category}
                </span>
              </div>
              
              <h3 className="text-white mb-2 group-hover:text-purple-400 transition-colors">
                {link.title}
              </h3>
              
              <p className="text-gray-400 truncate">{link.url}</p>
              
              <div className="mt-4 flex items-center gap-2 text-purple-400">
                <span>View</span>
                <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>
          ))}
        </div>

        {filteredLinks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No links available in this category</p>
          </div>
        )}
      </div>
    </section>
  );
}