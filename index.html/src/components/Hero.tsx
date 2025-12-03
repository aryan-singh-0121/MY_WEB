import { useState, useEffect } from 'react';
import { Heart, MessageCircle, Users, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { TypewriterText } from './TypewriterText';
import profileImage from 'figma:asset/cee077a0b90c40b9c5f979c25ec7b9605ba09595.png';

export function Hero() {
  const [profile, setProfile] = useState({
    name: 'Aryan Singh',
    bio: 'Full Stack Developer | AI Enthusiast | Problem Solver',
    profilePicture: profileImage,
  });

  const [stats, setStats] = useState({
    likes: 1247,
    follows: 532,
    comments: 89,
  });

  const [statusVideos, setStatusVideos] = useState([
    { id: 1, thumbnail: 'https://images.unsplash.com/photo-1569693799105-4eb645d89aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9qZWN0fGVufDF8fHx8MTc2NDc0NjcxOHww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Latest Project' },
    { id: 2, thumbnail: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NjQ3MDA0NzF8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Coding Session' },
  ]);

  useEffect(() => {
    const savedProfile = localStorage.getItem('profile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setProfile({
        name: parsed.name || 'Aryan Singh',
        bio: parsed.bio || 'Full Stack Developer | AI Enthusiast | Problem Solver',
        profilePicture: parsed.profilePicture || profileImage,
      });
    }

    const savedStats = localStorage.getItem('stats');
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }

    const savedStatus = localStorage.getItem('statusVideos');
    if (savedStatus) {
      setStatusVideos(JSON.parse(savedStatus));
    }
  }, []);

  const handleLike = () => {
    const newStats = { ...stats, likes: stats.likes + 1 };
    setStats(newStats);
    localStorage.setItem('stats', JSON.stringify(newStats));
  };

  const handleFollow = () => {
    const newStats = { ...stats, follows: stats.follows + 1 };
    setStats(newStats);
    localStorage.setItem('stats', JSON.stringify(newStats));
  };

  const welcomeTexts = [
    'Welcome to Aryan Singh Web Page',
    'Explore My Projects',
    'Meet Arya AI Assistant',
    'Discover My Work',
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ top: '10%', left: '10%' }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ bottom: '10%', right: '10%' }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Animated Welcome Text */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400 mb-4 min-h-[80px] flex items-center justify-center">
            <TypewriterText texts={welcomeTexts} typingSpeed={100} deletingSpeed={50} pauseTime={2000} />
          </h1>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="relative group">
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur opacity-75"
                animate={{
                  opacity: [0.75, 1, 0.75],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div className="relative w-64 h-64 mx-auto lg:mx-0">
                <ImageWithFallback
                  src={profile.profilePicture}
                  alt={profile.name}
                  className="w-full h-full rounded-full object-cover border-4 border-purple-500/50"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center lg:text-left space-y-4"
            >
              <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                {profile.name}
              </h2>
              <p className="text-gray-300 text-xl">{profile.bio}</p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLike}
                className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-purple-500/20 hover:border-purple-500/50 transition-all group"
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Heart className="text-pink-500 group-hover:fill-pink-500 transition-all" size={24} />
                </div>
                <motion.p
                  key={stats.likes}
                  initial={{ scale: 1.5, color: '#ec4899' }}
                  animate={{ scale: 1, color: '#ffffff' }}
                  className="text-2xl text-white"
                >
                  {stats.likes}
                </motion.p>
                <p className="text-gray-400">Likes</p>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleFollow}
                className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-purple-500/20 hover:border-purple-500/50 transition-all group"
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Users className="text-purple-500 group-hover:scale-110 transition-all" size={24} />
                </div>
                <motion.p
                  key={stats.follows}
                  initial={{ scale: 1.5, color: '#a855f7' }}
                  animate={{ scale: 1, color: '#ffffff' }}
                  className="text-2xl text-white"
                >
                  {stats.follows}
                </motion.p>
                <p className="text-gray-400">Follows</p>
              </motion.button>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-purple-500/20"
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <MessageCircle className="text-blue-500" size={24} />
                </div>
                <p className="text-2xl text-white">{stats.comments}</p>
                <p className="text-gray-400">Comments</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Status Videos */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-white text-center lg:text-left">Status Updates</h3>
            <div className="grid grid-cols-2 gap-4">
              {statusVideos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative group cursor-pointer bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden border border-purple-500/20 hover:border-purple-500/50 transition-all"
                >
                  <div className="aspect-[9/16] relative">
                    <ImageWithFallback
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <motion.div
                      className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Play className="text-white" size={48} />
                      </motion.div>
                    </motion.div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-white">{video.title}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
