import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Profile } from '@/lib/profiles';

interface MatchModalProps {
  profile: Profile | null;
  onClose: () => void;
  onMessage: () => void;
}

export default function MatchModal({ profile, onClose, onMessage }: MatchModalProps) {
  return (
    <AnimatePresence>
      {profile && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.85)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Burst particles */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-primary"
              style={{ top: '50%', left: '50%' }}
              initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
              animate={{
                scale: [0, 1, 0],
                x: Math.cos((i / 12) * Math.PI * 2) * (80 + Math.random() * 60),
                y: Math.sin((i / 12) * Math.PI * 2) * (80 + Math.random() * 60),
                opacity: [1, 1, 0],
              }}
              transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' as const }}
            />
          ))}

          <motion.div
            className="relative rounded-3xl overflow-hidden max-w-sm w-full border border-primary/30 text-center"
            style={{
              background: 'linear-gradient(160deg, #1A0A10 0%, #0D0608 100%)',
              boxShadow: '0 0 80px rgba(232,24,90,0.3)',
            }}
            initial={{ scale: 0.7, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.7, opacity: 0, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Gradient header */}
            <div
              className="relative h-32 flex items-center justify-center"
              style={{
                background:
                  'linear-gradient(135deg, rgba(232,24,90,0.4) 0%, rgba(123,31,162,0.4) 100%)',
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.8, repeat: 2 }}
                className="text-6xl"
              >
                💕
              </motion.div>
            </div>

            {/* Profile photo */}
            <div className="relative -mt-12 flex justify-center mb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.2 }}
                className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary shadow-xl shadow-primary/40"
              >
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            <div className="px-8 pb-8">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2
                  className="text-4xl font-bold text-foreground mb-1"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    textShadow: '0 0 20px rgba(232,24,90,0.5)',
                  }}
                >
                  It's a Match!
                </h2>
                <p className="text-muted-foreground text-sm mb-6">
                  You and{' '}
                  <span className="text-primary font-semibold">{profile.name}</span> liked each
                  other
                </p>

                <div className="flex flex-col gap-3">
                  <Button
                    onClick={onMessage}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/30"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Send a Message
                  </Button>
                  <Button
                    onClick={onClose}
                    variant="outline"
                    className="w-full border-border text-muted-foreground hover:text-foreground"
                  >
                    Keep Swiping
                  </Button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
