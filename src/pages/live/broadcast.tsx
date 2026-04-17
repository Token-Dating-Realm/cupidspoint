import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  ArrowLeft,
  Send,
  Settings,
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

const USER_COLORS = ['#FF2D78', '#A855F7', '#EC4899', '#F97316', '#06B6D4', '#10B981'];
const MOCK_VIEWERS = ['Alex_M', 'Sarah_K', 'Jordan', 'Mike_T', 'Priya', 'Casey', 'Taylor'];
const MOCK_MSGS = [
  'You look great! 😍', 'This is so fun!!', 'Match me!!', '🔥🔥🔥',
  'First time here, love it!', 'omg yes!!', '❤️❤️❤️', 'Go for it!!',
];

export default function BroadcastPage() {
  const [streamTitle, setStreamTitle] = useState('');
  const [isSetup, setIsSetup] = useState(true);
  const [viewers, setViewers] = useState(0);
  const [hearts, setHearts] = useState(0);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [duration, setDuration] = useState(0);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Use a unique channel per broadcast session
  const channelId = useRef(`broadcast-${Date.now()}`);

  const agora = useAgora({ channel: channelId.current, role: 'host' });

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Simulate viewers + chat when live
  useEffect(() => {
    if (!agora.joined) return;

    // Ramp up viewers
    const viewerInterval = setInterval(() => {
      setViewers((v) => Math.min(v + Math.floor(Math.random() * 15) + 1, 5000));
    }, 3000);

    // Simulate chat
    const chatInterval = setInterval(() => {
      const user = MOCK_VIEWERS[Math.floor(Math.random() * MOCK_VIEWERS.length)];
      const text = MOCK_MSGS[Math.floor(Math.random() * MOCK_MSGS.length)];
      const color = USER_COLORS[Math.floor(Math.random() * USER_COLORS.length)];
      setChatMessages((prev) => [
        ...prev.slice(-60),
        { id: msgCounterRef.current++, user, text, color },
      ]);
      if (Math.random() > 0.6) setHearts((h) => h + Math.floor(Math.random() * 5) + 1);
    }, 2000);

    // Duration timer
    timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000);

    return () => {
      clearInterval(viewerInterval);
      clearInterval(chatInterval);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [agora.joined]);

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const startStream = async () => {
    setIsSetup(false);
    await agora.join();
    setChatMessages([
      { id: msgCounterRef.current++, user: 'System', text: '🎉 Your stream is live!', color: '#E8185A', isSystem: true },
    ]);
  };

  const endStream = async () => {
    await agora.leave();
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const sendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      { id: msgCounterRef.current++, user: 'You (Host)', text: chatInput.trim(), color: '#E8185A' },
    ]);
    setChatInput('');
  };

  return (
    <>
      <title>Go Live — CupidsPoint</title>

      <div className="min-h-screen pt-16 flex flex-col" style={{ background: '#080305' }}>
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <Link to="/live" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Rooms</span>
          </Link>
          {agora.joined && (
            <div className="flex items-center gap-3 text-sm">
              <div className="flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                <motion.div
                  className="w-1.5 h-1.5 bg-white rounded-full"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                LIVE {formatDuration(duration)}
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Eye className="w-4 h-4" />
                {viewers.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Heart className="w-4 h-4 text-primary" />
                {hearts.toLocaleString()}
              </div>
            </div>
          )}
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Setup screen */}
        <AnimatePresence>
          {isSetup && (
            <motion.div
              className="flex-1 flex items-center justify-center p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div
                className="w-full max-w-md rounded-3xl border border-border p-8"
                style={{ background: '#1A0A10' }}
              >
                <div className="text-center mb-8">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(232,24,90,0.15)', border: '1px solid rgba(232,24,90,0.3)' }}
                  >
                    <Video className="w-8 h-8 text-primary" />
                  </div>
                  <h1
                    className="text-3xl font-bold text-foreground mb-2"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Go Live
                  </h1>
                  <p className="text-muted-foreground text-sm">
                    Set up your stream and let the world find you
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Stream Title
                    </label>
                    <Input
                      value={streamTitle}
                      onChange={(e) => setStreamTitle(e.target.value)}
                      placeholder="e.g. Looking for my person 💕"
                      className="bg-muted border-border"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {['Dating Vibes', 'Speed Dating', 'Reality Show', 'First Date', 'Chill', 'Q&A'].map(
                      (tag) => (
                        <button
                          key={tag}
                          className="px-3 py-2 rounded-xl text-xs font-semibold border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all duration-200"
                        >
                          {tag}
                        </button>
                      )
                    )}
                  </div>

                  <div
                    className="p-4 rounded-xl border border-border text-sm text-muted-foreground"
                    style={{ background: 'rgba(232,24,90,0.05)' }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Settings className="w-4 h-4 text-primary" />
                      <span className="text-foreground font-medium text-xs">Stream Settings</span>
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span>Video Quality</span>
                        <span className="text-primary">720p HD</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Powered by</span>
                        <span className="text-primary">Agora RTC</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={startStream}
                    disabled={agora.joining}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 text-base shadow-xl shadow-primary/30"
                  >
                    {agora.joining ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' as const }}
                        />
                        Connecting...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Video className="w-5 h-5" />
                        Start Streaming
                      </span>
                    )}
                  </Button>

                  {agora.error && (
                    <p className="text-destructive text-xs text-center">{agora.error}</p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live broadcast view */}
        {!isSetup && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            {/* Video */}
            <div className="flex-1 flex flex-col">
              <div className="relative flex-1 min-h-[300px] bg-black">
                {agora.localVideoTrack && agora.cameraEnabled ? (
                  <VideoPlayer
                    videoTrack={agora.localVideoTrack}
                    className="w-full h-full"
                    muted
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center"
                    style={{
                      background: 'radial-gradient(ellipse at center, rgba(232,24,90,0.15) 0%, #080305 70%)',
                      minHeight: 300,
                    }}
                  >
                    <VideoOff className="w-12 h-12 text-muted-foreground mb-3" />
                    <p className="text-muted-foreground text-sm">
                      {agora.joining ? 'Starting camera...' : 'Camera off'}
                    </p>
                  </div>
                )}

                {/* Overlay */}
                {agora.joined && (
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <div className="flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                      <motion.div
                        className="w-1.5 h-1.5 bg-white rounded-full"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                      LIVE
                    </div>
                    <div className="bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                      {formatDuration(duration)}
                    </div>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div
                className="px-4 py-3 border-t border-border flex items-center justify-center gap-4"
                style={{ background: '#0D0608' }}
              >
                <button
                  onClick={agora.toggleMic}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                    agora.micEnabled
                      ? 'bg-muted hover:bg-muted/80 text-foreground'
                      : 'bg-destructive/20 text-destructive border border-destructive/40'
                  }`}
                >
                  {agora.micEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </button>

                <button
                  onClick={agora.toggleCamera}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                    agora.cameraEnabled
                      ? 'bg-muted hover:bg-muted/80 text-foreground'
                      : 'bg-destructive/20 text-destructive border border-destructive/40'
                  }`}
                >
                  {agora.cameraEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </button>

                <button
                  onClick={endStream}
                  className="w-14 h-14 rounded-full bg-destructive hover:bg-destructive/90 flex items-center justify-center text-white shadow-lg shadow-destructive/30 transition-all duration-200"
                >
                  <PhoneOff className="w-6 h-6" />
                </button>

                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  {viewers.toLocaleString()}
                </div>

                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Heart className="w-4 h-4 text-primary" />
                  {hearts.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Chat */}
            <div
              className="w-full lg:w-80 flex flex-col border-t lg:border-t-0 lg:border-l border-border"
              style={{ background: '#0D0608', maxHeight: '400px', minHeight: '280px' }}
            >
              <div className="px-4 py-3 border-b border-border flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">Live Chat</span>
              </div>
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
                {chatMessages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`text-xs ${msg.isSystem ? 'text-center' : 'flex items-start gap-1.5'}`}
                  >
                    {msg.isSystem ? (
                      <span
                        className="inline-block px-3 py-1 rounded-full"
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
              <div className="px-3 py-3 border-t border-border flex items-center gap-2">
                <Input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendChat()}
                  placeholder="Chat with viewers..."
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
        )}
      </div>
    </>
  );
}
