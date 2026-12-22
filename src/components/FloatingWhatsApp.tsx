import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/siteData';
import { TACTILE_SPRING } from './MotionPrimitives';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    'Hello THE HUSTLE MEDIA, I would like to enquire about your NFC products and digital services.'
  );

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BRAND.name} on WhatsApp (${BRAND.whatsappDisplay})`}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...TACTILE_SPRING, delay: 0.35 }}
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#FF6B00] sm:px-5 text-sm font-semibold text-black shadow-[0_14px_34px_-8px_rgba(255,107,0,0.6)] transition-colors duration-200 hover:bg-[#FF7E24] focus-visible:outline-2 focus-visible:outline-white"
    >
      <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </motion.a>
  );
}
