import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Clock,
  Users,
  Video,
  Heart,
  Zap,
  Calendar,
  Play,
  Trophy,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// ── Types ────────────────────────────────────────────────────────────────────
interface SpeedDatingEvent {
  id: string;
  title: string;
  description: string;
  startTime: Date;
  duration: number; // minutes
  roundDuration: number; // seconds per match
  maxParticipants: number;
  currentParticipants: number;
  ageRange: string;
  status: 'upcoming' | 'live' | 'ended';
  hostName: string;
  hostPhoto: string;
  tags: string[];
}

// ── Mock data ────────────────────────────────────────────────────────────────
const EVENTS: SpeedDatingEvent[] = [
  {
    id: 'event-1',
    title: '20s & 30s Speed Dating',
    description: '3-minute rounds with singles in their 20s and 30s. Fast-paced, fun, and real connections.',
    startTime: new Date(Date.now() + 15 * 60 * 1000), // 15 min from now
    duration: 45,
    roundDuration: 180,
    maxParticipants: 20,
    currentParticipants: 14,
    ageRange: '20-35',
    status: 'upcoming',
    hostName: 'Sofia',
    hostPhoto: '/airo-assets/images/profiles/discover-1',
    tags: ['20s', '30s', 'Fast-Paced'],
  },
  {
    id: 'event-2',
    title: 'LGBTQ+ Pride Night',
    description: 'Inclusive speed dating for the LGBTQ+ community. All orientations welcome.',
    startTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours
    duration: 60,
    roundDuration: 240,
    maxParticipants: 16,
    currentParticipants: 9,
    ageRange: '21+',
    status: 'upcoming',
    hostName: 'Luna',
    hostPhoto: '/airo-assets/images/profiles/discover-3',
    tags: ['LGBTQ+', 'Inclusive', 'Pride'],
  },
  {
    id: 'event-3',
    title: 'Professionals Mixer',
    description: 'Speed dating for career-focused singles. 4-minute rounds to make meaningful connections.',
    startTime: new Date(Date.now() - 10 * 60 * 1000), // Started 10 min ago
    duration: 60,
    roundDuration: 240,
    maxParticipants: 24,
    currentParticipants: 22,
    ageRange: '25-45',
    status: 'live',
    hostName: 'Marcus',
    hostPhoto: '/airo-assets/images/profiles/discover-2',
    tags: ['Professionals', 'Career', '30s-40s'],
  },
  {
    id: 'event-4',
    title: 'Late Night Vibes',
    description: 'Chill speed dating for night owls. Relaxed 5-minute rounds with good energy.',
    startTime: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours
    duration: 75,
    roundDuration: 300,
    maxParticipants: 18,
    currentParticipants: 6,
    ageRange: '21-40',
    status: 'upcoming',
    hostName: 'Jade',
    hostPhoto: '/airo-assets/images/profiles/discover-5',
    tags: ['Night Owls', 'Chill', 'Relaxed'],
  },
];

// ── Countdown timer ──────────────────────────────────────────────────────────
function CountdownTimer({ targetDate }: { targetDate: Date }) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = targetDate.getTime() - now;
      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        clearInterval(interval);
        return;
      }
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ hours, minutes, seconds });
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="flex items-center gap-2">
      {timeLeft.hours > 0 && (
        <>
          <div className="flex flex-col items-center">
            <div
              className="text-2xl font-bold text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {String(timeLeft.hours).padStart(2, '0')}
            </div>
            <span className="text-xs text-muted-foreground">hrs</span>
          </div>
          <span className="text-xl text-muted-foreground">:</span>
        </>
      )}
      <div className="flex flex-col items-center">
        <div
          className="text-2xl font-bold text-foreground"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {String(timeLeft.minutes).padStart(2, '0')}
        </div>
        <span className="text-xs text-muted-foreground">min</span>
      </div>
      <span className="text-xl text-muted-foreground">:</span>
      <div className="flex flex-col items-center">
        <div
          className="text-2xl font-bold text-foreground"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {String(timeLeft.seconds).padStart(2, '0')}
        </div>
        <span className="text-xs text-muted-foreground">sec</span>
      </div>
    </div>
  );
}

// ── Event card ───────────────────────────────────────────────────────────────
function EventCard({ event, index }: { event: SpeedDatingEvent; index: number }) {
  const spotsLeft = event.maxParticipants - event.currentParticipants;
  const fillPct = (event.currentParticipants / event.maxParticipants) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="group rounded-3xl border border-border overflow-hidden transition-all duration-300 hover:border-primary/40"
      style={{ background: '#1A0A10' }}
    >
      {/* Header with status */}
      <div className="relative p-5 pb-4">
        {event.status === 'live' && (
          <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
            <motion.div
              className="w-1.5 h-1.5 bg-white rounded-full"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            LIVE NOW
          </div>
        )}

        <div className="flex items-start gap-3 mb-4">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/40 shadow-lg shadow-primary/20">
            <img src={event.hostPhoto} alt={event.hostName} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <h3
              className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {event.title}
            </h3>
            <p className="text-xs text-muted-foreground">Hosted by {event.hostName}</p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{event.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {event.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full"
              style={{
                background: 'rgba(232,24,90,0.12)',
                color: '#FF6B9D',
                border: '1px solid rgba(232,24,90,0.3)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-foreground font-semibold">{event.roundDuration / 60} min</span>
            <span className="text-muted-foreground text-xs">per round</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-foreground font-semibold">{event.ageRange}</span>
            <span className="text-muted-foreground text-xs">age range</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Video className="w-4 h-4 text-primary" />
            <span className="text-foreground font-semibold">{event.duration} min</span>
            <span className="text-muted-foreground text-xs">total event</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-foreground font-semibold">{event.currentParticipants}</span>
            <span className="text-muted-foreground text-xs">joined</span>
          </div>
        </div>

        {/* Spots progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-muted-foreground">
              {spotsLeft} {spotsLeft === 1 ? 'spot' : 'spots'} left
            </span>
            <span className="text-xs text-muted-foreground">
              {event.currentParticipants} / {event.maxParticipants}
            </span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${fillPct}%` }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            />
          </div>
        </div>

        {/* Countdown or status */}
        {event.status === 'upcoming' && (
          <div
            className="rounded-2xl p-3 mb-4"
            style={{ background: 'rgba(232,24,90,0.08)', border: '1px solid rgba(232,24,90,0.2)' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-semibold">Starts in</span>
              <CountdownTimer targetDate={event.startTime} />
            </div>
          </div>
        )}

        {event.status === 'live' && (
          <div
            className="rounded-2xl p-3 mb-4"
            style={{ background: 'rgba(255,0,0,0.1)', border: '1px solid rgba(255,0,0,0.3)' }}
          >
            <div className="flex items-center justify-center gap-2">
              <Play className="w-4 h-4 text-red-500" />
              <span className="text-sm font-bold text-red-500">Event in progress</span>
            </div>
          </div>
        )}

        {/* CTA */}
        <Link to={`/speed-dating/${event.id}`}>
          <Button
            className={`w-full font-semibold ${
              event.status === 'live'
                ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30'
                : 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30'
            }`}
          >
            {event.status === 'live' ? (
              <>
                <Play className="w-4 h-4 mr-2" />
                Join Now
              </>
            ) : (
              <>
                <Calendar className="w-4 h-4 mr-2" />
                Reserve Spot
              </>
            )}
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function SpeedDatingPage() {
  const upcomingEvents = EVENTS.filter((e) => e.status === 'upcoming');
  const liveEvents = EVENTS.filter((e) => e.status === 'live');

  return (
    <>
      <title>Speed Dating Events — CupidsPoint</title>
      <meta
        name="description"
        content="Join live speed dating events on CupidsPoint. Meet singles in timed video rounds and find your match in real time."
      />

      <div className="min-h-screen pt-24 pb-16">
        {/* Hero */}
        <section className="relative overflow-hidden mb-16">
          <div className="absolute inset-0" style={{ background: '#0D0608' }} />
          {/* Gradient orbs */}
          <motion.div
            className="absolute -left-32 top-0 w-[500px] h-[500px] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(232,24,90,0.2) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' as const }}
          />
          <motion.div
            className="absolute -right-32 bottom-0 w-[400px] h-[400px] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(123,31,162,0.18) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' as const, delay: 3 }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: copy */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6"
                  style={{
                    background: 'rgba(232,24,90,0.12)',
                    border: '1px solid rgba(232,24,90,0.35)',
                  }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="text-xs font-bold text-primary tracking-widest uppercase">
                    Live Speed Dating
                  </span>
                </motion.div>

                <h1
                  className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-none mb-6"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  <span className="text-foreground">Meet Your Match</span>
                  <br />
                  <span
                    className="relative"
                    style={{
                      background: 'linear-gradient(135deg, #FF2D78 0%, #E8185A 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    In Minutes
                  </span>
                </h1>

                <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
                  Join scheduled speed dating events with live video rounds. 3-5 minutes per match,
                  real-time connections, and instant chemistry. No waiting, no ghosting — just real
                  people looking for love.
                </p>

                {/* Stats row */}
                <div className="flex items-center gap-6 mb-8">
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <Trophy className="w-5 h-5 text-yellow-400" />
                      <span
                        className="text-2xl font-bold text-foreground"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        12K+
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Matches made</p>
                  </div>
                  <div className="w-px h-10 bg-border" />
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <Flame className="w-5 h-5 text-primary" />
                      <span
                        className="text-2xl font-bold text-foreground"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        4.8
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Avg rating</p>
                  </div>
                  <div className="w-px h-10 bg-border" />
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <Users className="w-5 h-5 text-secondary" />
                      <span
                        className="text-2xl font-bold text-foreground"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {liveEvents.length}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Live now</p>
                  </div>
                </div>

                {/* CTA */}
                {liveEvents.length > 0 && (
                  <Link to={`/speed-dating/${liveEvents[0].id}`}>
                    <Button
                      size="lg"
                      className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 shadow-2xl shadow-red-600/40"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Join Live Event Now
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                )}
              </motion.div>

              {/* Right: image */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="relative rounded-3xl overflow-hidden border border-border shadow-2xl">
                  <img
                    src="/airo-assets/images/pages/speed-dating/hero"
                    alt="Speed dating event"
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  {/* Floating stats */}
                  <motion.div
                    className="absolute top-4 right-4 rounded-2xl px-4 py-3"
                    style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(12px)' }}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <motion.div
                        className="w-2 h-2 bg-red-500 rounded-full"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                      <span className="text-white text-xs font-bold">LIVE</span>
                    </div>
                    <p className="text-white/70 text-xs">
                      {liveEvents.reduce((sum, e) => sum + e.currentParticipants, 0)} people dating now
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Events section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Live events */}
          {liveEvents.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  className="w-2.5 h-2.5 bg-red-500 rounded-full"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <h2
                  className="text-3xl font-bold text-foreground"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Live Now
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {liveEvents.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming events */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-6 h-6 text-primary" />
              <h2
                className="text-3xl font-bold text-foreground"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Upcoming Events
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
