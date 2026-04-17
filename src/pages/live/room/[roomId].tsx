import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  Eye,
  MessageCircle,
  Gift,
  Share2,
  ArrowLeft,
  Send,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAgora } from '@/lib/useAgora';
import VideoPlayer from '@/components/VideoPlayer';

interface ChatMessage {
  id: number;
  user: string;
  text: string;
  color: string;
  isSystem?: boolean;
}

interface FloatingReaction {
  id: number;
  emoji: string;
  x: number;
}

const ROOM_DATA: Record<string, { name: string; title: string; color: string; avatar: string }> = {
  'room-sofia': { name: 'Sofia_Rose', title: 'Dating Vibes & Good Energy ✨', color: '#E8185A', avatar: 'S' },
  'room-marcus': { name: 'Marcus_J', title: 'Speed Dating Round — Join Now!', color: '#7B1FA2', avatar: 'M' },
  'room-luna': { name: 'Luna_Star', title: 'Reality Show — Who Will I Match? 🔥', color: '#FF2D78', avatar: 'L' },
  'room-alex': { name: 'Alex_K', title: 'First Date Nerves — Chat With Me', color: '#A855F7', avatar: 'A' },
  'room-jade': { name: 'Jade_M', title: 'Looking for My Person 💕', color: '#EC4899', avatar: 'J' },
  'room-ryan': { name: 'Ryan_T', title: "Chill Stream — Let's Talk", color: '#06B6D4', avatar: 'R' },
};

const MOCK_CHAT: ChatMessage[] = [
  { id: 1, user: 'Alex_M', text: 'You look amazing! 😍', color: '#FF2D78' },
  { id: 2, user: 'Sarah_K', text: 'This is so fun!!', color: '#A855F7' },
  { id: 3, user: 'Jordan', text: 'First time here, love it!', color: '#EC4899' },
  { id: 4, user: 'Mike_T', text: 'Match her!! 🔥🔥', color: '#F97316' },
  { id: 5, user: 'Priya', text: 'omg I love this app', color: '#06B6D4' },
];

const REACTIONS = ['❤️', '🔥', '😍', '💕', '✨', '👏'];
const USER_COLORS = ['#FF2D78', '#A855F7', '#EC4899', '#F97316', '#06B6D4', '#10B981'];

export default function LiveRoomPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const room = ROOM_DATA[roomId ?? ''] ?? {
    name: 'Unknown',
    title: 'Live Room',
    color: '#E8185A',
    avatar: '?',
  };

  const [viewers] = useState(Math.floor(Math.random() * 3000) + 500);
  const [hearts, setHearts] = useState(Math.floor(Math.random() * 2000) + 200);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(MOCK_CHAT);
  const [chatInput, setChatInput] = useState('');
  const [floatingReactions, setFloatingReactions] = useState<FloatingReaction[]>([]);
  const [matched, setMatched] = useState(false);
  const [showMatchModal, setShowMatchModal] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const reactionCounterRef = useRef(0);
  const msgCounterRef = useRef(100);

  // Agora — audience mode for room viewer
  const agora = useAgora({ channel: roomId ?? 'default', role: 'audience' });

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Simulate incoming chat messages
  useEffect(() => {
    const names = ['Jamie', 'Taylor', 'Casey', 'Morgan', 'Riley', 'Drew'];
    const msgs = [
      'This is amazing! 🔥', 'Send hearts!!', 'You two would be perfect 💕',
      'Match match match!', 'omg yes!!', 'First time watching, love it',
      '❤️❤️❤️', 'Go for it!!', 'This app is everything',
    ];
    const interval = setInterval(() => {
      const name = names[Math.floor(Math.random() * names.length)];
      const text = msgs[Math.floor(Math.random() * msgs.length)];
      const color = USER_COLORS[Math.floor(Math.random() * USER_COLORS.length)];
      setChatMessages((prev) => [
        ...prev.slice(-50),
        { id: msgCounterRef.current++, user: name, text, color },
      ]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const sendReaction = (emoji: string) => {
    const id = reactionCounterRef.current++;
    setFloatingReactions((prev) => [
      ...prev.slice(-15),
      { id, emoji, x: 20 + Math.random() * 60 },
    ]);
    setHearts((h) => h + 1);
  };

  const sendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      { id: msgCounterRef.current++, user: 'You', text: chatInput.trim(), color: '#E8185A' },
    ]);
    setChatInput('');
  };

  const handleMatch = () => {
    setMatched(true);
    setShowMatchModal(true);
    setChatMessages((prev) => [
      ...prev,
      { id: msgCounterRef.current++, user: 'System', text: '💕 You sent a match request!', color: '#E8185A', isSystem: true },
    ]);
  };

  return (
    <>
      <title>{room.name} — Live on CupidsPoint</title>

      <div className="min-h-screen pt-16 flex flex-col" style={{ background: '#080305' }}>
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <Link to="/live" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">All Rooms</span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Eye className="w-4 h-4" />
              {viewers.toLocaleString()}
            </div>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* ── Video area ── */}
          <div className="flex-1 flex flex-col">
            {/* Video */}
            <div className="relative flex-1 min-h-[300px] lg:min-h-0 bg-black">
              {agora.joined && agora.remoteUsers[0]?.videoTrack ? (
                <VideoPlayer
                  videoTrack={agora.remoteUsers[0].videoTrack}
                  className="w-full h-full"
                />
              ) : (
                /* Placeholder when not connected */
                <div
                  className="w-full h-full flex flex-col items-center justify-center"
                  style={{
                    background: `radial-gradient(ellipse at center, ${room.color}20 0%, #080305 70%)`,
                    minHeight: 320,
                  }}
                >
                  <div
                    className="w-24 h-24 rounded-full flex items-center justify-center text-white text-4xl font-bold border-2 mb-4"
                    style={{
                      background: `linear-gradient(135deg, ${room.color}, ${room.color}80)`,
                      borderColor: room.color,
                      fontFamily: 'var(--font-heading)',
                    }}
                  >
                    {room.avatar}
                  </div>
                  <p className="text-foreground font-semibold text-lg mb-1">{room.name}</p>
                  <p className="text-muted-foreground text-sm mb-6 text-center px-4">{room.title}</p>
                  {!agora.joined && (
                    <Button
                      onClick={agora.join}
                      disabled={agora.joining}
                      className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30"
                    >
                      {agora.joining ? 'Connecting...' : 'Join Live Stream'}
                    </Button>
                  )}
                  {agora.error && (
                    <p className="text-destructive text-xs mt-3 max-w-xs text-center">{agora.error}</p>
                  )}
                </div>
              )}

              {/* Overlay badges */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <div className="flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  <motion.div
                    className="w-1.5 h-1.5 bg-white rounded-full"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  LIVE
                </div>
              </div>

              {/* Floating reactions overlay */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <AnimatePresence>
                  {floatingReactions.map((r) => (
                    <motion.div
                      key={r.id}
                      className="absolute text-2xl"
                      style={{ left: `${r.x}%`, bottom: '15%' }}
                      initial={{ y: 0, opacity: 1, scale: 0.8 }}
                      animate={{ y: -200, opacity: 0, scale: 1.3 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 2, ease: 'easeOut' as const }}
                    >
                      {r.emoji}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Broadcaster info + actions */}
            <div
              className="px-4 py-3 border-t border-border flex items-center gap-3"
              style={{ background: '#0D0608' }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${room.color}, ${room.color}80)`,
                  fontFamily: 'var(--font-heading)',
                }}
              >
                {room.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-foreground font-semibold text-sm">{room.name}</p>
                <p className="text-muted-foreground text-xs truncate">{room.title}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => sendReaction('❤️')}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Heart className={`w-5 h-5 ${hearts > 200 ? 'fill-primary text-primary' : ''}`} />
                  <span>{hearts.toLocaleString()}</span>
                </button>
                <Button
                  size="sm"
                  onClick={handleMatch}
                  disabled={matched}
                  className={`text-xs px-4 ${matched ? 'bg-muted text-muted-foreground' : 'bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/20'}`}
                >
                  {matched ? 'Matched ✓' : 'Match'}
                </Button>
              </div>
            </div>

            {/* Reaction bar */}
            <div
              className="px-4 py-2 flex items-center gap-3 border-t border-border"
              style={{ background: '#0D0608' }}
            >
              <span className="text-xs text-muted-foreground">React:</span>
              {REACTIONS.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => sendReaction(emoji)}
                  className="text-xl hover:scale-125 transition-transform duration-150 active:scale-95"
                >
                  {emoji}
                </button>
              ))}
              <div className="flex-1" />
              <button className="text-muted-foreground hover:text-primary transition-colors">
                <Gift className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* ── Chat sidebar ── */}
          <div
            className="w-full lg:w-80 flex flex-col border-t lg:border-t-0 lg:border-l border-border"
            style={{ background: '#0D0608', maxHeight: '400px', minHeight: '300px' }}
          >
            {/* Chat header */}
            <div className="px-4 py-3 border-b border-border flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">Live Chat</span>
              <div className="flex-1" />
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="w-3 h-3" />
                {viewers.toLocaleString()}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
              {chatMessages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`text-xs ${msg.isSystem ? 'text-center' : 'flex items-start gap-1.5'}`}
                >
                  {msg.isSystem ? (
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs"
                      style={{ background: 'rgba(232,24,90,0.15)', color: '#E8185A' }}
                    >
                      {msg.text}
                    </span>
                  ) : (
                    <>
                      <span className="font-semibold shrink-0" style={{ color: msg.color }}>
                        {msg.user}:
                      </span>
                      <span className="text-white/70 break-words">{msg.text}</span>
                    </>
                  )}
                </motion.div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Chat input */}
            <div className="px-3 py-3 border-t border-border flex items-center gap-2">
              <Input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendChat()}
                placeholder="Say something..."
                className="flex-1 bg-muted border-border text-sm h-9"
              />
              <Button
                size="sm"
                onClick={sendChat}
                disabled={!chatInput.trim()}
                className="h-9 w-9 p-0 bg-primary hover:bg-primary/90 text-white shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Match modal */}
      <AnimatePresence>
        {showMatchModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.8)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowMatchModal(false)}
          >
            <motion.div
              className="rounded-3xl p-8 text-center max-w-sm w-full border border-primary/30"
              style={{ background: 'linear-gradient(135deg, #1A0A10, #0D0608)' }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.6, repeat: 3 }}
                className="text-5xl mb-4"
              >
                💕
              </motion.div>
              <h2
                className="text-3xl font-bold text-foreground mb-2"
                style={{ fontFamily: 'var(--font-heading)', textShadow: '0 0 20px rgba(232,24,90,0.5)' }}
              >
                Match Sent!
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                You sent a match request to <span className="text-primary font-semibold">{room.name}</span>. If they match back, you'll get a private video call!
              </p>
              <Button
                onClick={() => setShowMatchModal(false)}
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
              >
                Keep Watching
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
