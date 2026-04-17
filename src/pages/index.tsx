import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import {
  Heart,
  Video,
  Zap,
  Users,
  Star,
  ChevronRight,
  Mic,
  MessageCircle,
  Eye,
  Gift,
  Timer,
  Tv2,
} from 'lucide-react';

// ── Floating heart particle ──────────────────────────────────────────────────
function HeartParticle({ x, delay, size }: { x: number; delay: number; size: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: `${x}%`, bottom: '-10%' }}
      initial={{ y: 0, opacity: 0, scale: 0.5 }}
      animate={{
        y: [0, -600],
        opacity: [0, 0.8, 0.6, 0],
        scale: [0.5, 1, 0.8],
        x: [0, Math.random() > 0.5 ? 30 : -30],
      }}
      transition={{
        duration: 6 + Math.random() * 4,
        delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 3,
        ease: 'easeOut',
      }}
    >
      <Heart
        className="text-primary fill-primary"
        style={{ width: size, height: size, opacity: 0.7 }}
      />
    </motion.div>
  );
}

// ── Live stream mockup ───────────────────────────────────────────────────────
function LiveStreamMockup() {
  const [viewers] = useState(2847);
  const [reactions] = useState(['❤️', '🔥', '😍', '💕', '✨']);
  const [floatingReactions, setFloatingReactions] = useState<
    { id: number; emoji: string; x: number }[]
  >([]);
  const counterRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const emoji = reactions[Math.floor(Math.random() * reactions.length)];
      const id = counterRef.current++;
      setFloatingReactions((prev) => [...prev.slice(-8), { id, emoji, x: 20 + Math.random() * 60 }]);
    }, 800);
    return () => clearInterval(interval);
  }, [reactions]);

  const chatMessages = [
    { user: 'Alex_M', msg: 'You look amazing! 😍', color: '#FF2D78' },
    { user: 'Sarah_K', msg: 'This is so fun!!', color: '#A855F7' },
    { user: 'Jordan', msg: 'First time here, love it!', color: '#EC4899' },
    { user: 'Mike_T', msg: 'Match her!! 🔥🔥', color: '#F97316' },
  ];

  return (
    <motion.div
      className="relative w-full max-w-sm mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' as const }}
    >
      {/* Outer glow */}
      <motion.div
        className="absolute -inset-4 rounded-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(232,24,90,0.35) 0%, rgba(123,31,162,0.2) 50%, transparent 70%)',
        }}
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' as const }}
      />

      {/* Phone frame */}
      <div
        className="relative rounded-3xl overflow-hidden border border-white/10"
        style={{
          background: 'linear-gradient(160deg, #1A0A10 0%, #0D0608 100%)',
          boxShadow: '0 0 60px rgba(232,24,90,0.25), 0 0 120px rgba(123,31,162,0.15)',
        }}
      >
        {/* Broadcaster image */}
        <div className="relative h-72 overflow-hidden">
          <img
            src="/airo-assets/images/pages/home/hero-stream"
            alt="Live streamer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0608] via-transparent to-transparent" />

          {/* LIVE badge */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <motion.div
              className="relative flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <motion.div
                className="w-1.5 h-1.5 bg-white rounded-full"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              LIVE
              {/* Pulse ring */}
              <motion.div
                className="absolute inset-0 rounded-full border border-red-400"
                animate={{ scale: [1, 1.4], opacity: [0.8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.div>
          </div>

          {/* Viewer count */}
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
            <Eye className="w-3 h-3" />
            <span>{viewers.toLocaleString()}</span>
          </div>

          {/* Floating reactions */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <AnimatePresence>
              {floatingReactions.map((r) => (
                <motion.div
                  key={r.id}
                  className="absolute text-lg"
                  style={{ left: `${r.x}%`, bottom: '10%' }}
                  initial={{ y: 0, opacity: 1, scale: 0.8 }}
                  animate={{ y: -120, opacity: 0, scale: 1.2 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.5, ease: 'easeOut' as const }}
                >
                  {r.emoji}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Broadcaster info */}
        <div className="px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-xs font-bold">
              S
            </div>
            <div>
              <p className="text-white text-sm font-semibold">Sofia_Rose</p>
              <p className="text-muted-foreground text-xs">Dating & Vibes ✨</p>
            </div>
          </div>
          <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 text-white text-xs px-3 h-7 shadow-lg shadow-primary/30"
          >
            Match
          </Button>
        </div>

        {/* Chat */}
        <div className="px-4 pb-3 space-y-1.5">
          {chatMessages.map((msg, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-1.5 text-xs"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.3 }}
            >
              <span className="font-semibold shrink-0" style={{ color: msg.color }}>
                {msg.user}:
              </span>
              <span className="text-white/70">{msg.msg}</span>
            </motion.div>
          ))}
        </div>

        {/* Reaction bar */}
        <div className="px-4 pb-4 flex items-center gap-3 border-t border-white/5 pt-3">
          {['❤️', '🔥', '😍', '💕'].map((emoji) => (
            <button
              key={emoji}
              className="text-base hover:scale-125 transition-transform duration-150"
            >
              {emoji}
            </button>
          ))}
          <div className="flex-1 bg-white/5 rounded-full px-3 py-1.5 text-xs text-white/40">
            Say something...
          </div>
          <Gift className="w-4 h-4 text-primary" />
        </div>
      </div>
    </motion.div>
  );
}

// ── Stat card ────────────────────────────────────────────────────────────────
function StatCard({ value, label }: { value: string; label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <p
        className="text-4xl lg:text-5xl font-bold text-primary"
        style={{ fontFamily: 'var(--font-heading)', textShadow: '0 0 30px rgba(232,24,90,0.5)' }}
      >
        {value}
      </p>
      <p className="text-muted-foreground text-sm mt-1">{label}</p>
    </motion.div>
  );
}

// ── Feature card ─────────────────────────────────────────────────────────────
function FeatureCard({
  title,
  description,
  icon: Icon,
  image,
  large,
  delay,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  image?: string;
  large?: boolean;
  delay: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: 'easeOut' as const }}
      className={`group relative rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer ${
        large ? 'md:row-span-2' : ''
      }`}
      style={{
        background: 'linear-gradient(135deg, #1A0A10 0%, #0D0608 100%)',
        boxShadow: '0 0 0 rgba(232,24,90,0)',
      }}
      whileHover={{
        y: -4,
        boxShadow: '0 8px 40px rgba(232,24,90,0.2)',
      }}
    >
      {image && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0608] via-[#0D0608]/40 to-transparent" />
        </div>
      )}
      <div className={`p-6 ${!image ? 'h-full flex flex-col justify-between min-h-[200px]' : ''}`}>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
          style={{ background: 'rgba(232,24,90,0.15)', border: '1px solid rgba(232,24,90,0.3)' }}
        >
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3
            className="text-xl font-bold text-foreground mb-2"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        </div>
      </div>
      {/* Glow border on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 0 1px rgba(232,24,90,0.4)' }}
      />
    </motion.div>
  );
}

// ── Step card ────────────────────────────────────────────────────────────────
function StepCard({
  number,
  title,
  description,
  icon: Icon,
  delay,
}: {
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
  delay: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: 'easeOut' as const }}
      className="flex flex-col items-center text-center"
    >
      <div className="relative mb-6">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, rgba(232,24,90,0.2), rgba(123,31,162,0.2))',
            border: '1px solid rgba(232,24,90,0.3)',
          }}
        >
          <Icon className="w-7 h-7 text-primary" />
        </div>
        <span
          className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {number}
        </span>
      </div>
      <h3
        className="text-lg font-bold text-foreground mb-2"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">{description}</p>
    </motion.div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    x: 5 + (i * 8) % 90,
    delay: i * 0.5,
    size: 10 + (i % 4) * 4,
  }));

  return (
    <>
      <title>CupidsPoint — Find Love. Live.</title>
      <meta
        name="description"
        content="The world's first live dating show platform. Live video dating, speed dating events, and reality show-style streaming rooms. Find real love in real time."
      />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Deep layered background */}
        <div className="absolute inset-0" style={{ background: '#0D0608' }} />
        {/* Large crimson orb left */}
        <motion.div
          className="absolute -left-40 top-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(232,24,90,0.22) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' as const }}
        />
        {/* Purple orb right */}
        <motion.div
          className="absolute -right-40 bottom-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(123,31,162,0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' as const, delay: 2 }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(232,24,90,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(232,24,90,0.6) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        {/* Floating hearts */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((p, i) => (
            <HeartParticle key={i} {...p} />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: copy */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' as const }}
            >
              {/* Live pill */}
              <motion.div
                className="inline-flex items-center gap-2.5 rounded-full px-4 py-2 mb-8"
                style={{
                  background: 'rgba(232,24,90,0.12)',
                  border: '1px solid rgba(232,24,90,0.35)',
                  backdropFilter: 'blur(8px)',
                }}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <motion.div
                  className="w-2 h-2 bg-red-500 rounded-full"
                  animate={{ opacity: [1, 0.2, 1], scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                />
                <span className="text-xs font-bold text-primary tracking-widest uppercase">
                  2,847 people live right now
                </span>
              </motion.div>

              {/* Headline */}
              <h1
                className="font-bold leading-none mb-6"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}
              >
                <motion.span
                  className="block text-foreground"
                  style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.7 }}
                >
                  Find Love.
                </motion.span>
                <motion.span
                  className="block relative"
                  style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                >
                  {/* Glow behind text */}
                  <span
                    className="absolute inset-0 blur-2xl opacity-60 select-none pointer-events-none"
                    style={{ color: '#E8185A', fontFamily: 'var(--font-heading)' }}
                    aria-hidden
                  >
                    Live.
                  </span>
                  <span
                    className="relative"
                    style={{
                      background: 'linear-gradient(135deg, #FF2D78 0%, #E8185A 50%, #C2185B 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Live.
                  </span>
                </motion.span>
              </h1>

              <motion.p
                className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.7 }}
              >
                The world's first live dating show platform. Stream yourself, join speed dating
                events, and find real connections — no filters, no scripts, just you.
              </motion.p>

              {/* CTAs */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 mb-10"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.6 }}
              >
                <Link to="/live/broadcast">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto text-white font-bold px-8 text-base shadow-2xl transition-all duration-200 hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, #FF2D78 0%, #E8185A 100%)',
                      boxShadow: '0 8px 32px rgba(232,24,90,0.45)',
                    }}
                  >
                    <Video className="w-5 h-5 mr-2" />
                    Start Streaming Free
                  </Button>
                </Link>
                <Link to="/profiles">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto font-semibold px-8 text-base transition-all duration-200 hover:scale-105"
                    style={{
                      border: '1px solid rgba(255,255,255,0.18)',
                      background: 'rgba(255,255,255,0.05)',
                      backdropFilter: 'blur(8px)',
                      color: 'white',
                    }}
                  >
                    Discover People
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </motion.div>

              {/* Trust row */}
              <motion.div
                className="flex items-center gap-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <div className="flex -space-x-2.5">
                  {['#E8185A', '#7B1FA2', '#FF2D78', '#A855F7', '#EC4899'].map((color, i) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full border-2 flex items-center justify-center text-white text-xs font-bold shadow-lg"
                      style={{ background: color, borderColor: '#0D0608' }}
                    >
                      {['A', 'S', 'M', 'J', 'L'][i]}
                    </div>
                  ))}
                </div>
                <div className="h-8 w-px bg-white/10" />
                <div>
                  <div className="flex items-center gap-0.5 mb-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">500K+ matches made</p>
                </div>
                <div className="h-8 w-px bg-white/10 hidden sm:block" />
                <div className="hidden sm:block">
                  <p className="text-foreground font-bold text-sm">4.9 / 5</p>
                  <p className="text-xs text-muted-foreground">App Store rating</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: live stream mockup */}
            <motion.div
              className="flex justify-center lg:justify-end"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' as const }}
            >
              <LiveStreamMockup />
            </motion.div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, #0D0608)' }}
        />
      </section>

      {/* ── STATS ── */}
      <section
        className="py-16 border-y border-border"
        style={{
          background:
            'linear-gradient(90deg, rgba(232,24,90,0.05) 0%, rgba(123,31,162,0.05) 50%, rgba(232,24,90,0.05) 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard value="10K+" label="Live Streams Daily" />
            <StatCard value="500K+" label="Matches Made" />
            <StatCard value="50+" label="Countries" />
            <StatCard value="4.9★" label="App Store Rating" />
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">
              Everything You Need
            </p>
            <h2
              className="text-4xl lg:text-5xl font-bold text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Dating, Reimagined
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Three ways to connect — all live, all real, all on CupidsPoint.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            <FeatureCard
              title="Live Dating Rooms"
              description="Go live and let viewers match with you in real time. React, chat, and connect with an audience that's rooting for your love story."
              icon={Video}
              image="/airo-assets/images/pages/home/hero-stream"
              large
              delay={0}
            />
            <FeatureCard
              title="Speed Dating Events"
              description="Join timed one-on-one video rounds. 3 minutes, real chemistry, instant match or pass. No awkward ghosting."
              icon={Timer}
              image="/airo-assets/images/pages/home/speed-dating"
              delay={0.1}
            />
            <FeatureCard
              title="Reality Show Feed"
              description="Watch featured streamers, send gifts, vote for couples, and experience dating as live entertainment."
              icon={Tv2}
              image="/airo-assets/images/pages/home/reality-show"
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        id="how-it-works"
        className="py-24"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(123,31,162,0.08) 0%, transparent 70%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">
              Simple as 1-2-3
            </p>
            <h2
              className="text-4xl lg:text-5xl font-bold text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              How It Works
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

            <StepCard
              number="1"
              title="Create Your Profile"
              description="Set up your profile in minutes. Add photos, your vibe, and what you're looking for."
              icon={Users}
              delay={0}
            />
            <StepCard
              number="2"
              title="Go Live or Join"
              description="Start your own live stream or browse active rooms. Speed dating events run every hour."
              icon={Mic}
              delay={0.15}
            />
            <StepCard
              number="3"
              title="Match & Connect"
              description="When sparks fly, match instantly. Move to a private one-on-one video call and take it from there."
              icon={Heart}
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* ── LIVE NOW PREVIEW ── */}
      <section id="live-now" className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <motion.div
                  className="w-2.5 h-2.5 bg-red-500 rounded-full"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <span className="text-primary text-sm font-semibold tracking-widest uppercase">
                  Live Right Now
                </span>
              </div>
              <h2
                className="text-3xl lg:text-4xl font-bold text-foreground"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Join the Action
              </h2>
            </div>
            <Link to="/live">
              <Button variant="outline" className="hidden sm:flex border-border hover:border-primary">
                View All Rooms <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Sofia_Rose', viewers: 2847, tag: 'Dating Vibes', color: '#E8185A' },
              { name: 'Marcus_J', viewers: 1203, tag: 'Speed Dating', color: '#7B1FA2' },
              { name: 'Luna_Star', viewers: 4521, tag: 'Reality Show', color: '#FF2D78' },
              { name: 'Alex_K', viewers: 892, tag: 'First Date', color: '#A855F7' },
            ].map((streamer, i) => (
              <motion.div
                key={streamer.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl overflow-hidden border border-border hover:border-primary/40 cursor-pointer transition-all duration-300"
                style={{ background: '#1A0A10' }}
              >
                <div
                  className="h-36 flex items-center justify-center relative"
                  style={{
                    background: `radial-gradient(ellipse at center, ${streamer.color}30 0%, #0D0608 70%)`,
                  }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold border-2"
                    style={{
                      background: `linear-gradient(135deg, ${streamer.color}, ${streamer.color}80)`,
                      borderColor: streamer.color,
                      fontFamily: 'var(--font-heading)',
                    }}
                  >
                    {streamer.name[0]}
                  </div>
                  {/* LIVE */}
                  <div className="absolute top-2 left-2 flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    <motion.div
                      className="w-1 h-1 bg-white rounded-full"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                    LIVE
                  </div>
                  {/* Viewers */}
                  <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/50 text-white text-xs px-1.5 py-0.5 rounded-full">
                    <Eye className="w-2.5 h-2.5" />
                    {streamer.viewers.toLocaleString()}
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-foreground text-sm font-semibold">{streamer.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: `${streamer.color}20`,
                        color: streamer.color,
                        border: `1px solid ${streamer.color}40`,
                      }}
                    >
                      {streamer.tag}
                    </span>
                    <MessageCircle className="w-3.5 h-3.5 text-muted-foreground" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        id="signup"
        className="py-28 relative overflow-hidden border-t border-border"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 30% 50%, rgba(232,24,90,0.15) 0%, rgba(123,31,162,0.1) 40%, transparent 70%), #0D0608',
        }}
      >
        {/* Decorative floating hearts */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <HeartParticle key={i} x={10 + i * 15} delay={i * 0.8} size={12 + i * 3} />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2
                  className="text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Go Live.{' '}
                  <span
                    className="text-primary"
                    style={{ textShadow: '0 0 30px rgba(232,24,90,0.5)' }}
                  >
                    Find Love.
                  </span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  Join thousands of people finding real connections every day. Your love story is
                  one stream away.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                  <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-6 shadow-lg shadow-primary/30 whitespace-nowrap">
                    Get Early Access
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Free to join. No credit card required.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: Video, label: 'Live Streaming', desc: 'Go live in seconds' },
                { icon: Zap, label: 'Speed Dating', desc: '3-min video rounds' },
                { icon: Heart, label: 'Instant Match', desc: 'Real-time connections' },
                { icon: Tv2, label: 'Reality Feed', desc: 'Watch & participate' },
              ].map(({ icon: Icon, label, desc }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="p-4 rounded-2xl border border-border"
                  style={{ background: '#1A0A10' }}
                >
                  <Icon className="w-6 h-6 text-primary mb-2" />
                  <p className="text-foreground text-sm font-semibold">{label}</p>
                  <p className="text-muted-foreground text-xs mt-0.5">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
