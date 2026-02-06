import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, MessageCircle, Send, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop animate-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-md modal-content rounded-2xl p-8 animate-modal-scale"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 bg-slate-800/50 hover:bg-slate-700/50 rounded-full flex items-center justify-center text-blue-300 hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-4 h-4" />
            </motion.button>

            {/* Header */}
            <div className="text-center mb-6">
              <motion.div
                className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-4"
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(59, 130, 246, 0.3)",
                    "0 0 30px rgba(59, 130, 246, 0.5)",
                    "0 0 20px rgba(59, 130, 246, 0.3)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <MessageCircle className="w-8 h-8 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold text-enhanced-strong mb-2">Contact Support</h2>
              <p className="text-blue-200 text-enhanced">
                Get in touch with our team for assistance
              </p>
            </div>

            {/* Contact Options */}
            <div className="space-y-4 mb-6">
              {/* Email Option */}
              <motion.a
                href="mailto:support@esim-g.com?subject=eSIM Support Request&body=Hello eSIM G Team,%0D%0A%0D%0AI need assistance with:%0D%0A%0D%0A[Please describe your issue here]%0D%0A%0D%0AThank you!"
                className="block w-full p-4 card-glass rounded-xl hover:border-blue-500/40 transition-all duration-300 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-enhanced mb-1">Email Support</h3>
                    <p className="text-blue-300 text-sm">support@esim-g.com</p>
                    <p className="text-blue-400 text-xs">Response within 24 hours</p>
                  </div>
                  <Send className="w-5 h-5 text-blue-400 group-hover:text-white transition-colors" />
                </div>
              </motion.a>

              {/* WhatsApp Option */}
              <motion.div
                className="block w-full p-4 card-glass rounded-xl opacity-75 cursor-not-allowed"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-enhanced mb-1">WhatsApp</h3>
                    <p className="text-blue-300 text-sm">Coming Soon</p>
                    <p className="text-blue-400 text-xs">Instant messaging support</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Quick Info */}
            <div className="bg-gradient-to-r from-emerald-600/20 to-cyan-600/20 backdrop-blur-sm border border-emerald-500/30 rounded-xl p-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <motion.div
                    className="w-2 h-2 bg-white rounded-full"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [1, 0.8, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
                <div>
                  <p className="text-emerald-300 font-semibold text-sm">We're here to help!</p>
                  <p className="text-blue-200 text-xs leading-relaxed">
                    Our support team is available to assist with eSIM activation, 
                    troubleshooting, and any questions about our services.
                  </p>
                </div>
              </div>
            </div>

            {/* Close Button */}
            <div className="mt-6 text-center">
              <Button
                onClick={onClose}
                variant="outline"
                className="border-blue-700/50 text-blue-200 hover:bg-blue-600/30 px-8 py-2"
              >
                Close
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;