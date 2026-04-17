import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MessageCircle, Video, Phone, ArrowLeft, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PROFILES } from '@/lib/profiles';

// Simulate some pre-existing matches
const MOCK_MATCHES = PROFILES.slice(0, 4).map((p) => ({
  ...p,
  lastMessage: [
    "Hey! I saw you're live right now 👀",
    'Your profile is so interesting!',
    'We should definitely chat sometime 💕',
    null,
  ][PROFILES.indexOf(p)] as string | null,
  unread: [2, 0, 1, 0][PROFILES.indexOf(p)],
  time: ['2m ago', '1h ago', '3h ago', 'Just matched'][PROFILES.indexOf(p)],
}));

interface Message {
  id: number;
  text: string;
  fromMe: boolean;
  time: string;
}

const INITIAL_MESSAGES: Record<string, Message[]> = {
  sofia: [
    { id: 1, text: "Hey! I saw you're live right now 👀", fromMe: false, time: '2m ago' },
    { id: 2, text: "You should come watch!", fromMe: false, time: '2m ago' },
  ],
  luna: [
    { id: 1, text: 'Your profile is so interesting!', fromMe: false, time: '1h ago' },
  ],
};

export default function MatchesPage() {
  const [activeMatch, setActiveMatch] = useState<(typeof MOCK_MATCHES)[0] | null>(null);
  const [messages, setMessages] = useState<Record<string, Message[]>>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const msgCounter = { current: 100 };

  const sendMessage = () => {
    if (!input.trim() || !activeMatch) return;
    const newMsg: Message = {
      id: msgCounter.current++,
      text: input.trim(),
      fromMe: true,
      time: 'Just now',
    };
    setMessages((prev) => ({
      ...prev,
      [activeMatch.id]: [...(prev[activeMatch.id] ?? []), newMsg],
    }));
    setInput('');

    // Simulate reply
    setTimeout(() => {
      const replies = [
        "That's so sweet! 😊",
        'Haha yes!! 🔥',
        'We should video chat sometime!',
        '💕',
        'Omg same!!',
      ];
      const reply: Message = {
        id: msgCounter.current++,
        text: replies[Math.floor(Math.random() * replies.length)],
        fromMe: false,
        time: 'Just now',
      };
      setMessages((prev) => ({
        ...prev,
        [activeMatch.id]: [...(prev[activeMatch.id] ?? []), reply],
      }));
    }, 1500);
  };

  return (
    <>
      <title>Matches — CupidsPoint</title>

      <div className="min-h-screen pt-16 flex flex-col" style={{ background: '#080305' }}>
        <div className="flex-1 flex max-w-4xl mx-auto w-full border-x border-border">
          {/* Matches list */}
          <div
            className={`w-full md:w-80 flex flex-col border-r border-border ${activeMatch ? 'hidden md:flex' : 'flex'}`}
          >
            {/* Header */}
            <div className="px-4 py-4 border-b border-border">
              <div className="flex items-center gap-3 mb-1">
                <Link to="/profiles" className="text-muted-foreground hover:text-foreground transition-colors">
                  <ArrowLeft className="w-4 h-4" />
                </Link>
                <h1
                  className="text-2xl font-bold text-foreground"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Matches
                </h1>
              </div>
              <p className="text-muted-foreground text-xs pl-7">
                {MOCK_MATCHES.length} people liked you back
              </p>
            </div>

            {/* New matches row */}
            <div className="px-4 py-3 border-b border-border">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                New Matches
              </p>
              <div className="flex gap-3 overflow-x-auto pb-1">
                {MOCK_MATCHES.map((match) => (
                  <button
                    key={match.id}
                    onClick={() => setActiveMatch(match)}
                    className="flex flex-col items-center gap-1.5 shrink-0"
                  >
                    <div className="relative">
                      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary shadow-md shadow-primary/20">
                        <img src={match.photo} alt={match.name} className="w-full h-full object-cover" />
                      </div>
                      {match.isLive && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full border-2 border-[#080305]" />
                      )}
                      {match.unread > 0 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {match.unread}
                        </div>
                      )}
                    </div>
                    <span className="text-xs text-foreground font-medium">{match.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Messages list */}
            <div className="flex-1 overflow-y-auto">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-4 py-3">
                Messages
              </p>
              {MOCK_MATCHES.map((match) => (
                <button
                  key={match.id}
                  onClick={() => setActiveMatch(match)}
                  className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-colors text-left ${
                    activeMatch?.id === match.id ? 'bg-muted/40' : ''
                  }`}
                >
                  <div className="relative shrink-0">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <img src={match.photo} alt={match.name} className="w-full h-full object-cover" />
                    </div>
                    {match.isLive && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-[#080305]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-foreground text-sm font-semibold">{match.name}</span>
                      <span className="text-muted-foreground text-xs">{match.time}</span>
                    </div>
                    <p className={`text-xs truncate ${match.unread > 0 ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                      {match.lastMessage ?? '💕 You matched!'}
                    </p>
                  </div>
                  {match.unread > 0 && (
                    <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {match.unread}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat panel */}
          {activeMatch ? (
            <div className="flex-1 flex flex-col">
              {/* Chat header */}
              <div className="px-4 py-3 border-b border-border flex items-center gap-3">
                <button
                  onClick={() => setActiveMatch(null)}
                  className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <Link to={`/profiles/${activeMatch.id}`}>
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-border">
                    <img src={activeMatch.photo} alt={activeMatch.name} className="w-full h-full object-cover" />
                  </div>
                </Link>
                <div className="flex-1">
                  <p className="text-foreground font-semibold text-sm">{activeMatch.name}</p>
                  <p className="text-muted-foreground text-xs">
                    {activeMatch.isLive ? (
                      <span className="text-red-400 flex items-center gap-1">
                        <motion.div className="w-1.5 h-1.5 bg-red-400 rounded-full" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />
                        Live now
                      </span>
                    ) : 'Active recently'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link to={`/call/${activeMatch.id}`}>
                    <Button size="sm" className="h-8 px-3 text-xs bg-primary hover:bg-primary/90 text-white gap-1.5 shadow-md shadow-primary/20">
                      <Phone className="w-3.5 h-3.5" />
                      Video Call
                    </Button>
                  </Link>
                  {activeMatch.isLive && (
                    <Link to={`/live/room/room-${activeMatch.id}`}>
                      <Button size="sm" variant="outline" className="h-8 px-3 text-xs border-border gap-1.5">
                        <Video className="w-3.5 h-3.5 text-primary" />
                        Watch
                      </Button>
                    </Link>
                  )}
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                {/* Match banner */}
                <div className="text-center py-4">
                  <div className="text-3xl mb-2">💕</div>
                  <p className="text-sm font-semibold text-foreground">You matched with {activeMatch.name}!</p>
                  <p className="text-xs text-muted-foreground mt-1">Say something nice to start the conversation</p>
                </div>

                {(messages[activeMatch.id] ?? []).map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.fromMe ? 'justify-end' : 'justify-start'}`}
                  >
                    {!msg.fromMe && (
                      <div className="w-7 h-7 rounded-full overflow-hidden mr-2 shrink-0 self-end">
                        <img src={activeMatch.photo} alt={activeMatch.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div
                      className="max-w-[70%] px-4 py-2.5 rounded-2xl text-sm"
                      style={{
                        background: msg.fromMe
                          ? 'linear-gradient(135deg, #E8185A, #FF2D78)'
                          : '#1A0A10',
                        color: msg.fromMe ? 'white' : 'var(--foreground)',
                        border: msg.fromMe ? 'none' : '1px solid var(--border)',
                        borderBottomRightRadius: msg.fromMe ? 4 : undefined,
                        borderBottomLeftRadius: !msg.fromMe ? 4 : undefined,
                      }}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Input */}
              <div className="px-4 py-3 border-t border-border flex items-center gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder={`Message ${activeMatch.name}...`}
                  className="flex-1 bg-muted border-border"
                />
                <Button
                  onClick={sendMessage}
                  disabled={!input.trim()}
                  className="h-10 w-10 p-0 bg-primary hover:bg-primary/90 text-white shrink-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="hidden md:flex flex-1 items-center justify-center">
              <div className="text-center">
                <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-foreground font-semibold mb-1">Your Messages</p>
                <p className="text-muted-foreground text-sm">Select a match to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
