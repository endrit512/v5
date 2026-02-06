import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  X,
  Send,
  Minimize2,
  Bot,
  User,
  Sparkles,
  ChevronRight,
  Globe
} from 'lucide-react';
import { generateResponse, getQuickReplies } from '@/lib/chatResponseEngine';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from '@/hooks/useAuth';
import { getTranslations, getAvailableLanguages, Language } from '@/lib/chatTranslations';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatAgentProps {
  initialOpen?: boolean;
}

const ChatAgent: React.FC<ChatAgentProps> = ({ initialOpen = false }) => {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [quickReplies, setQuickReplies] = useState<string[]>([]);
  const [lastIntent, setLastIntent] = useState('greeting');
  const [language, setLanguage] = useState<Language>('en');
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { user } = useAuth();

  useEffect(() => {
    const saved = localStorage.getItem('esimg_chat_history');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setMessages(parsed.map((m: Message) => ({
          ...m,
          timestamp: new Date(m.timestamp)
        })));
      } catch {
        initializeChat();
      }
    } else {
      initializeChat();
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('esimg_chat_history', JSON.stringify(messages));
    }
  }, [messages]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, isMinimized]);

  const initializeChat = (lang: Language = language) => {
    const t = getTranslations(lang);
    const welcomeMessage: Message = {
      id: 'welcome',
      content: t.greetings[0],
      sender: 'bot',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
    setQuickReplies([t.viewPlans, t.checkCoverage, t.deviceCompatibility, t.setupGuide]);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const saveChatToDatabase = async (userMessage: string, botResponse: string) => {
    if (!user) return;

    try {
      await supabase.from('chat_conversations').insert({
        user_id: user.id,
        user_message: userMessage,
        bot_response: botResponse
      });
    } catch {
      console.log('Chat analytics not saved');
    }
  };

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      content: content.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setQuickReplies([]);
    setIsTyping(true);

    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

    const response = generateResponse(content, language);

    const botMessage: Message = {
      id: `bot-${Date.now()}`,
      content: response,
      sender: 'bot',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);

    const newQuickReplies = getQuickReplies(lastIntent, language);
    setQuickReplies(newQuickReplies);

    await saveChatToDatabase(content, response);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  const clearChat = () => {
    localStorage.removeItem('esimg_chat_history');
    initializeChat(language);
  };

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    setShowLanguageMenu(false);
    localStorage.setItem('esimg_chat_language', newLanguage);
    initializeChat(newLanguage);
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('esimg_chat_language') as Language;
    if (savedLanguage) {
      setLanguage(savedLanguage);
      initializeChat(savedLanguage);
    } else {
      initializeChat('en');
    }
  }, []);

  useEffect(() => {
    const handleOpenChat = () => {
      setIsOpen(true);
    };

    window.addEventListener('open-chat', handleOpenChat);
    return () => window.removeEventListener('open-chat', handleOpenChat);
  }, []);

  const formatMessage = (content: string) => {
    return content.split('\n').map((line, index) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return (
          <p key={index} className="font-bold text-white mt-2 mb-1">
            {line.replace(/\*\*/g, '')}
          </p>
        );
      }
      if (line.startsWith('- ')) {
        return (
          <p key={index} className="ml-2 text-cyan-100">
            {line}
          </p>
        );
      }
      if (line.match(/^\d+\./)) {
        return (
          <p key={index} className="ml-2 text-cyan-100 mt-1">
            {line}
          </p>
        );
      }
      if (line.trim() === '') {
        return <br key={index} />;
      }
      return (
        <p key={index} className="text-cyan-100">
          {line.replace(/\*\*/g, '')}
        </p>
      );
    });
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full shadow-2xl flex items-center justify-center group"
          >
            <MessageCircle className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute right-full mr-3 bg-slate-800 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
            >
              {getTranslations(language).chatWithUs}
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              height: isMinimized ? 'auto' : 'auto'
            }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[calc(100vw-3rem)] md:w-96 lg:w-[420px] max-h-[calc(100vh-6rem)] bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 rounded-2xl shadow-2xl border border-blue-700/30 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 p-3 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white font-bold text-sm sm:text-base truncate">{getTranslations(language).assistant}</h3>
                    <div className="flex items-center space-x-1">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-emerald-100 text-xs sm:text-sm">{getTranslations(language).online}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="relative">
                    <button
                      onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors flex-shrink-0"
                      title="Change language"
                    >
                      <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                    </button>
                    <AnimatePresence>
                      {showLanguageMenu && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full right-0 mt-2 bg-slate-800 rounded-lg shadow-lg border border-blue-700/30 z-50 overflow-hidden"
                        >
                          {getAvailableLanguages().map((lang) => (
                            <button
                              key={lang.code}
                              onClick={() => handleLanguageChange(lang.code)}
                              className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                                language === lang.code
                                  ? 'bg-emerald-600 text-white'
                                  : 'text-cyan-100 hover:bg-blue-700/50'
                              }`}
                            >
                              {lang.name}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <button
                    onClick={() => setIsMinimized(!isMinimized)}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors flex-shrink-0"
                  >
                    <Minimize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors flex-shrink-0"
                  >
                    <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {!isMinimized && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 scrollbar-thin scrollbar-thumb-blue-600 scrollbar-track-transparent" style={{ maxHeight: 'calc(100vh - 320px)', minHeight: '200px' }}>
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`flex items-start space-x-2 w-full max-w-[90%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                          <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.sender === 'user'
                              ? 'bg-gradient-to-br from-blue-500 to-cyan-500'
                              : 'bg-gradient-to-br from-emerald-500 to-cyan-500'
                          }`}>
                            {message.sender === 'user' ? (
                              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                            ) : (
                              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                            )}
                          </div>
                          <div className={`rounded-2xl p-2.5 sm:p-3 max-w-[calc(100%-2rem)] break-words ${
                            message.sender === 'user'
                              ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white'
                              : 'bg-slate-800/80 border border-blue-700/30'
                          }`}>
                            <div className="text-xs sm:text-sm leading-relaxed">
                              {message.sender === 'bot' ? formatMessage(message.content) : message.content}
                            </div>
                            <span className={`text-xs mt-1 block ${
                              message.sender === 'user' ? 'text-blue-200' : 'text-blue-400'
                            }`}>
                              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                      >
                        <div className="flex items-start space-x-2">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                          </div>
                          <div className="bg-slate-800/80 border border-blue-700/30 rounded-2xl p-2.5 sm:p-3">
                            <div className="flex space-x-1">
                              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>

                  {quickReplies.length > 0 && !isTyping && (
                    <div className="px-3 sm:px-4 pb-2">
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {quickReplies.map((reply, index) => (
                          <motion.button
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => handleQuickReply(reply)}
                            className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/30 rounded-full text-xs sm:text-sm text-cyan-200 hover:text-white transition-all flex items-center space-x-1"
                          >
                            <span className="line-clamp-1">{reply}</span>
                            <ChevronRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 flex-shrink-0" />
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-3 sm:p-4 border-t border-blue-700/30 bg-slate-900/50">
                    <div className="flex items-center space-x-2">
                      <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder={getTranslations(language).typeMessage}
                        className="flex-1 bg-slate-800/50 border border-blue-700/30 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all text-xs sm:text-sm"
                      />
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSendMessage(inputValue)}
                        disabled={!inputValue.trim() || isTyping}
                        className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition-all flex-shrink-0"
                      >
                        <Send className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </motion.button>
                    </div>
                    <div className="flex items-center justify-between mt-2 gap-2">
                      <button
                        onClick={clearChat}
                        className="text-xs text-blue-400 hover:text-blue-300 transition-colors truncate"
                      >
                        {getTranslations(language).clearConversation}
                      </button>
                      <span className="text-xs text-blue-400 flex-shrink-0">
                        {getTranslations(language).poweredBy}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatAgent;
