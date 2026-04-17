import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  MessageCircle,
  Heart,
  MoreVertical,
  Send,
  ChevronDown,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAgora } from '@/lib/useAgora';
import VideoPlayer from '@/components/VideoPlayer';
import { PROFILES } from '@/lib/profiles';

interface ChatMessage {
  id: number;
  text: string;
  fromMe: boolean;
}

const CALL_STATES = ['ringing', 'connecting', 'connected', 'ended'] as const;
type CallState = (typeof CALL_STATES)[number];

const AUTO_REPLIES = [
  'Hey! So glad you called 😊',
  'You look great btw!',
  'This is so much better than texting',
  'Haha yes!!',
  '💕',
  'Tell me more about yourself!',
  'I was hoping you would call',
];

export default function PrivateCallPage() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const profile = PROFILES.find((p) => p.id === userId);

  const [callState, setCallState] = useState<CallState>('ringing');
  const [duration, setDuration] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [pipMode, setPipMode] = useState(false); // picture-in-picture local video
  const [reactionBurst, setReactionBurst] = useState(false);
  const msgCounter = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Agora — both sides are hosts in a 1:1 RTC channel
  const channelId = `private-${[userId, 'me'].sort().join('-')}`;
  const agora = useAgora({ channel: channelId, role: 'host' });

  // Simulate ringing → connecting → connected
  useEffect(() => {
    const ringTimer = setTimeout(() => {
      setCallState('connecting');
      agora.join();
    }, 2500);
    return () => clearTimeout(ringTimer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (callState === 'connecting') {
      const connectTimer = setTimeout(() => setCallState('connected'), 2000);
      return () => clearTimeout(connectTimer);
    }
  }, [callState]);

  // Duration timer
  useEffect(() => {
    if (callState === 'connected') {
      timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
      // Simulate first message from other person
      setTimeout(() => {
        setChatMessages([
          { id: msgCounter.current++, text: "Hey! So glad you called 😊", fromMe: false },
        ]);
      }, 3000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [callState]);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const handleEndCall = useCallback(async () => {
    setCallState('ended');
    if (timerRef.current) clearInterval(timerRef.current);
    await agora.leave();
    setTimeout(() => navigate('/profiles/matches'), 2000);
  }, [agora, navigate]);

  const sendChat = () => {
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    setChatMessages((prev) => [...prev, { id: msgCounter.current++, text, fromMe: true }]);
    setChatInput('');
    // Simulate reply
    setTimeout(() => {
      const reply = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
      setChatMessages((prev) => [...prev, { id: msgCounter.current++, text: reply, fromMe: false }]);
    }, 1200 + Math.random() * 1000);
  };

  const sendHeart = () => {
    setReactionBurst(true);
    setTimeout(() => setReactionBurst(false), 1200);
  };

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#080305' }}>
        <div className="text-center">
          <p className="text-muted-foreground mb-4">User not found</p>
          <Link to="/profiles/matches"><Button variant="outline">Back to Matches</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <title>Call with {profile.name} — CupidsPoint</title>

      <div
        className="fixed inset-0 flex flex-col overflow-hidden"
        style={{ background: '#080305', zIndex: 40 }}
      >
        {/* ── RINGING state ── */}
        <AnimatePresence>
          {callState === 'ringing' && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center z-50"
              style={{ background: 'linear-gradient(160deg, #1A0A10 0%, #080305 100%)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              {/* Pulsing rings */}
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full border border-primary/30"
                  style={{ width: 120 + i * 60, height: 120 + i * 60 }}
                  animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.1, 0.4] }}
                  transition={{ duration: 2, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' as const }}
                />
              ))}

              <div className="relative z-10 flex flex-col items-center gap-6 text-center">
                <motion.div
                  className="w-28 h-28 rounded-full overflow-hidden border-4 border-primary shadow-2xl shadow-primary/40"
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' as const }}
                >
                  <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
                </motion.div>

                <div>
                  <h2
                    className="text-3xl font-bold text-foreground mb-1"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {profile.name}
                  </h2>
                  <p className="text-muted-foreground text-sm">Calling…</p>
                </div>

                {/* Animated dots */}
                <div className="flex gap-2">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-primary"
                      animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
                      transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }}
                    />
                  ))}
                </div>

                <Button
                  onClick={handleEndCall}
                  className="w-16 h-16 rounded-full bg-destructive hover:bg-destructive/90 text-white shadow-xl shadow-destructive/30 p-0"
                >
                  <PhoneOff className="w-7 h-7" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── CONNECTING state ── */}
        <AnimatePresence>
          {callState === 'connecting' && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center z-50"
              style={{ background: 'linear-gradient(160deg, #1A0A10 0%, #080305 100%)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="w-20 h-20 border-4 border-primary/30 border-t-primary rounded-full mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' as const }}
              />
              <p className="text-foreground font-semibold text-lg mb-1">Connecting…</p>
              <p className="text-muted-foreground text-sm">Setting up your private call</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── ENDED state ── */}
        <AnimatePresence>
          {callState === 'ended' && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center z-50"
              style={{ background: '#080305' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="text-5xl mb-4">👋</div>
              <h2
                className="text-3xl font-bold text-foreground mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Call Ended
              </h2>
              <p className="text-muted-foreground text-sm mb-1">
                Duration: {formatDuration(duration)}
              </p>
              <p className="text-muted-foreground text-xs">Returning to matches…</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── CONNECTED state ── */}
        {(callState === 'connected' || callState === 'connecting') && (
          <motion.div
            className="flex-1 flex flex-col relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: callState === 'connected' ? 1 : 0.4 }}
            transition={{ duration: 0.5 }}
          >
            {/* Remote video (full screen) */}
            <div className="absolute inset-0">
              {agora.remoteUsers[0]?.videoTrack ? (
                <VideoPlayer
                  videoTrack={agora.remoteUsers[0].videoTrack}
                  className="w-full h-full"
                />
              ) : (
                /* Placeholder remote video */
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{
                    background: `radial-gradient(ellipse at 50% 40%, rgba(232,24,90,0.15) 0%, #080305 65%)`,
                  }}
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/40 shadow-2xl shadow-primary/20">
                      <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
                    </div>
                    <p className="text-foreground font-semibold text-lg">{profile.name}</p>
                    <p className="text-muted-foreground text-sm">Camera connecting…</p>
                  </div>
                </div>
              )}
              {/* Gradient overlay bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
            </div>

            {/* Local video (PiP) */}
            <motion.div
              className="absolute top-16 right-4 rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl cursor-pointer"
              style={{ width: pipMode ? 160 : 100, height: pipMode ? 220 : 140, zIndex: 20 }}
              animate={{ width: pipMode ? 160 : 100, height: pipMode ? 220 : 140 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={() => setPipMode((v) => !v)}
            >
              {agora.localVideoTrack && agora.cameraEnabled ? (
                <VideoPlayer videoTrack={agora.localVideoTrack} className="w-full h-full" muted />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <VideoOff className="w-5 h-5 text-muted-foreground" />
                </div>
              )}
              <div className="absolute bottom-1 right-1">
                {pipMode
                  ? <Minimize2 className="w-3 h-3 text-white/60" />
                  : <Maximize2 className="w-3 h-3 text-white/60" />
                }
              </div>
            </motion.div>

            {/* Top bar */}
            <div className="relative z-10 flex items-center justify-between px-4 pt-4 pb-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-white/20">
                  <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm leading-tight">{profile.name}</p>
                  {callState === 'connected' && (
                    <p className="text-white/60 text-xs">{formatDuration(duration)}</p>
                  )}
                </div>
              </div>
              <button className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white transition-colors">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>

            {/* Heart reaction burst */}
            <AnimatePresence>
              {reactionBurst && (
                <div className="absolute inset-0 pointer-events-none z-30 flex items-center justify-center">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute text-2xl"
                      initial={{ opacity: 1, scale: 0.5, x: 0, y: 0 }}
                      animate={{
                        opacity: 0,
                        scale: 1.5,
                        x: (Math.random() - 0.5) * 200,
                        y: -100 - Math.random() * 100,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1, ease: 'easeOut' as const }}
                    >
                      ❤️
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>

            {/* Chat panel */}
            <AnimatePresence>
              {chatOpen && (
                <motion.div
                  className="absolute bottom-28 left-0 right-0 mx-4 rounded-2xl overflow-hidden border border-white/10 z-20"
                  style={{ background: 'rgba(13,6,8,0.92)', backdropFilter: 'blur(12px)', maxHeight: 260 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Chat header */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
                    <span className="text-white text-sm font-semibold">Chat</span>
                    <button onClick={() => setChatOpen(false)} className="text-white/50 hover:text-white transition-colors">
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Messages */}
                  <div className="overflow-y-auto px-4 py-3 space-y-2" style={{ maxHeight: 160 }}>
                    {chatMessages.length === 0 && (
                      <p className="text-white/40 text-xs text-center py-2">Say something 👋</p>
                    )}
                    {chatMessages.map((msg) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${msg.fromMe ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className="max-w-[75%] px-3 py-2 rounded-xl text-xs"
                          style={{
                            background: msg.fromMe
                              ? 'linear-gradient(135deg, #E8185A, #FF2D78)'
                              : 'rgba(255,255,255,0.12)',
                            color: 'white',
                            borderBottomRightRadius: msg.fromMe ? 4 : undefined,
                            borderBottomLeftRadius: !msg.fromMe ? 4 : undefined,
                          }}
                        >
                          {msg.text}
                        </div>
                      </motion.div>
                    ))}
                    <div ref={chatEndRef} />
                  </div>

                  {/* Input */}
                  <div className="px-3 py-2.5 border-t border-white/10 flex gap-2">
                    <Input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && sendChat()}
                      placeholder="Type a message…"
                      className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/40 text-xs h-8"
                    />
                    <Button
                      size="sm"
                      onClick={sendChat}
                      disabled={!chatInput.trim()}
                      className="h-8 w-8 p-0 bg-primary hover:bg-primary/90 text-white shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom controls */}
            <div className="absolute bottom-0 left-0 right-0 z-10 px-6 pb-8 pt-4">
              <div className="flex items-center justify-center gap-5">
                {/* Mute */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={agora.toggleMic}
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200 ${
                    agora.micEnabled
                      ? 'bg-white/15 backdrop-blur-sm text-white border border-white/20'
                      : 'bg-destructive/80 text-white border border-destructive'
                  }`}
                >
                  {agora.micEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
                </motion.button>

                {/* Camera */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={agora.toggleCamera}
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200 ${
                    agora.cameraEnabled
                      ? 'bg-white/15 backdrop-blur-sm text-white border border-white/20'
                      : 'bg-destructive/80 text-white border border-destructive'
                  }`}
                >
                  {agora.cameraEnabled ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
                </motion.button>

                {/* End call */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleEndCall}
                  className="w-16 h-16 rounded-full bg-destructive hover:bg-destructive/90 flex items-center justify-center text-white shadow-xl shadow-destructive/40"
                >
                  <PhoneOff className="w-7 h-7" />
                </motion.button>

                {/* Heart */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={sendHeart}
                  className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-sm text-white border border-white/20 flex items-center justify-center"
                >
                  <Heart className="w-6 h-6 text-primary" />
                </motion.button>

                {/* Chat */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setChatOpen((v) => !v)}
                  className={`relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200 ${
                    chatOpen
                      ? 'bg-primary text-white border border-primary'
                      : 'bg-white/15 backdrop-blur-sm text-white border border-white/20'
                  }`}
                >
                  <MessageCircle className="w-6 h-6" />
                  {chatMessages.filter((m) => !m.fromMe).length > 0 && !chatOpen && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full text-white text-xs flex items-center justify-center font-bold">
                      {chatMessages.filter((m) => !m.fromMe).length}
                    </span>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </>
  );
}
