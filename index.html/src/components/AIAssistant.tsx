import { useState } from 'react';
import { Bot, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! I\'m Arya AI. I can help you with questions about this portfolio, projects, uploads, and general web functionality. How can I assist you today?',
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    // Generate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 500);

    setInputMessage('');
  };

  const generateAIResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('upload') || lowerQuery.includes('admin')) {
      return 'To upload content, click the "Upload" button in the navigation bar. You\'ll need the admin password to access the upload panel where you can add profile pictures, gallery images, projects, certificates, status videos, and links.';
    }

    if (lowerQuery.includes('project')) {
      return 'You can view all my projects in the Gallery & Projects section. Each project includes a description and a link to the GitHub repository. You can also find download links in the Links section.';
    }

    if (lowerQuery.includes('download') || lowerQuery.includes('link')) {
      return 'All project download links are available in the "Links" section. You can filter them by category (Project or Other) and click to visit the respective pages.';
    }

    if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('social')) {
      return 'You can connect with me through:\n- Email: aryanrajppm@gmail.com\n- GitHub: github.com/aryan-singh-0121\n- Instagram: @_aryan_singh0121\n- LinkedIn: Check the Social section for the link!';
    }

    if (lowerQuery.includes('skill') || lowerQuery.includes('technology')) {
      return 'I specialize in Full Stack Development with expertise in React, Node.js, TypeScript, and modern web technologies. Check out the projects section to see my work!';
    }

    if (lowerQuery.includes('like') || lowerQuery.includes('follow') || lowerQuery.includes('comment')) {
      return 'You can interact with the profile by clicking the Like and Follow buttons in the Hero section. These stats are tracked and displayed in real-time!';
    }

    if (lowerQuery.includes('status') || lowerQuery.includes('video')) {
      return 'Status videos are displayed in the Hero section next to the profile picture. Click on any status thumbnail to view it. Admins can upload new status videos through the Upload section.';
    }

    return 'I can help you with:\n- Navigating the portfolio\n- Information about projects and uploads\n- How to use the admin upload feature\n- Contact and social media details\n- General questions about the website\n\nWhat would you like to know?';
  };

  return (
    <>
      {/* Floating AI Button */}
      <motion.button
        id="ai"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-2xl shadow-purple-500/50 hover:from-purple-600 hover:to-pink-600 transition-all z-40"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Bot size={32} />
        </motion.div>
      </motion.button>

      {/* AI Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] h-[600px] bg-slate-900 rounded-2xl shadow-2xl border border-purple-500/50 flex flex-col z-50"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-t-2xl flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Bot className="text-white" size={24} />
                <div>
                  <h3 className="text-white">Arya AI</h3>
                  <p className="text-white/80">Online</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 rounded-full p-1 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-xl ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                        : 'bg-white/10 text-gray-300 border border-purple-500/20'
                    }`}
                  >
                    <p className="whitespace-pre-line">{message.text}</p>
                    <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-white/70' : 'text-gray-500'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-purple-500/20">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-2 bg-white/10 border border-purple-500/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}