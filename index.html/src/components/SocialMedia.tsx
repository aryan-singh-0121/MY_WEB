import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export function SocialMedia() {
  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/aryan-singh-0121',
      icon: Github,
      color: 'from-gray-700 to-gray-900',
      hoverColor: 'hover:from-gray-600 hover:to-gray-800',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/_aryan_singh0121/',
      icon: Instagram,
      color: 'from-pink-500 to-purple-500',
      hoverColor: 'hover:from-pink-600 hover:to-purple-600',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/aryan-raj-3064a0395/',
      icon: Linkedin,
      color: 'from-blue-600 to-blue-800',
      hoverColor: 'hover:from-blue-500 hover:to-blue-700',
    },
    {
      name: 'Email',
      url: 'mailto:aryanrajppm@gmail.com',
      icon: Mail,
      color: 'from-red-500 to-orange-500',
      hoverColor: 'hover:from-red-600 hover:to-orange-600',
    },
  ];

  return (
    <section id="social" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4">
            Connect With Me
          </h2>
          <p className="text-gray-300">Let's stay connected on social media</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.name}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                whileHover={{ scale: 1.1, y: -10 }}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
              >
                <motion.div
                  className={`absolute -inset-1 bg-gradient-to-r ${social.color} rounded-xl blur opacity-75`}
                  animate={{
                    opacity: [0.75, 1, 0.75],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <div className="relative bg-slate-900 rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all">
                  <div className="flex flex-col items-center space-y-4">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                      className={`p-4 bg-gradient-to-r ${social.color} ${social.hoverColor} rounded-full transition-all`}
                    >
                      <Icon className="text-white" size={32} />
                    </motion.div>
                    <h3 className="text-white group-hover:text-purple-400 transition-colors">
                      {social.name}
                    </h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                      Follow me
                    </p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Email Display */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20">
            <p className="text-gray-400 mb-2">Email me directly at:</p>
            <a
              href="mailto:aryanrajppm@gmail.com"
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              aryanrajppm@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}