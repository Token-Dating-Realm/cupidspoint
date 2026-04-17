import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Heart,
  X,
  Users,
  ArrowLeft,
  Zap,
  MessageCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAgora } from '@/lib/useAgora';
import VideoPlayer from '@/components/VideoPlayer';

// ── Types ────────────────────────────────────────────────────────────────────
type RoundState = 'waiting' | 'matching' | 'active' | 'rating' | 'ended';

interface Match {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  interests: string[];
}

// ── Mock matches ─────────────────────────────────────────────────────────────
const MOCK_MATCHES: Match[] = [
  {
    id: 'sofia',
    name: 'Sofia',
    age: 28,
    photo: '/airo-assets/images/profiles/discover-1',
    bio: 'Coffee addict, dog mom, and adventure seeker',
    interests: ['Travel', 'Photography', 'Yoga'],
  },
  {
    id: 'luna',
    name: 'Luna',
    age: 26,
    photo: '/airo-assets/images/profiles/discover-3',
    bio: 'Artist by day, stargazer by night',
    interests: ['Art', 'Music', 'Astrology'],
  },
  {
    id: 'jade',
    name: 'Jade',
    age: 29,
    photo: '/airo-assets/images/profiles/discover-5',
    bio: 'Foodie, bookworm, and hopeless romantic',
    interests: ['Cooking', 'Reading', 'Wine'],
  },
  {
    id: 'marcus',
    name: 'Marcus',
    age: 31,
    photo: '/airo-assets/images/profiles/discover-2',
    bio: 'Fitness enthusiast and weekend hiker',
    interests: ['Fitness', 'Hiking', 'Cooking'],
  },
  {
    id: 'alex',
    name: 'Alex',
    age: 27,
    photo: '/airo-assets/images/profiles/discover-4',
    bio: 'Tech geek with a love for live music',
    interests: ['Tech', 'Music', 'Gaming'],
  },
];

// ── Round timer ──────────────────────────────────────────────────────────────
function RoundTimer({ seconds, total }: { seconds: number; total: number }) {
  const pct = (seconds / total) * 100;
  const isLow = seconds <= 10;

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.div
        className={`text-5xl font-bold ${isLow ? 'text-red-500' : 'text-foreground'}`}
        style={{ fontFamily: 'var(--font-heading)' }}
        animate={isLow ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.5, repeat: isLow ? Infinity : 0 }}
      >
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
      </motion.div>
      <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${isLow ? 'bg-red-500' : 'bg-primary'}`}
          style={{ width: `${pct}%` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <p className="text-xs text-muted-foreground">Time remaining</p>
    </div>
  );
}

// ── Rating modal ─────────────────────────────────────────────────────────────
function RatingModal({
  match,
  onRate,
}: {
  match: Match;
  onRate: (liked: boolean) => void;
}) {
  return (
    <motion.div
      className="absolute inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="rounded-3xl border border-border p-8 max-w-md w-full mx-4"
        style={{ background: '#1A0A10' }}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="text-center mb-6">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/40 mx-auto mb-4 shadow-xl shadow-primary/20">
            <img src={match.photo} alt={match.name} className="w-full h-full object-cover" />
          </div>
          <h3
            className="text-2xl font-bold text-foreground mb-1"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {match.name}, {match.age}
          </h3>
          <p className="text-sm text-muted-foreground mb-4">{match.bio}</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {match.interests.map((int) => (
              <span
                key={int}
                className="text-xs px-3 py-1 rounded-full"
                style={{
                  background: 'rgba(232,24,90,0.12)',
                  color: '#FF6B9D',
                  border: '1px solid rgba(232,24,90,0.3)',
                }}
              >
                {int}
              </span>
            ))}
          </div>
        </div>

        <p className="text-center text-muted-foreground text-sm mb-6">
          Did you feel a connection?
        </p>

        <div className="flex gap-4">
          <Button
            onClick={() => onRate(false)}
            variant="outline"
            className="flex-1 h-14 border-border text-muted-foreground hover:text-foreground gap-2"
          >
            <X className="w-5 h-5 text-destructive" />
            Pass
          </Button>
          <Button
            onClick={() => onRate(true)}
            className="flex-1 h-14 bg-primary hover:bg-primary/90 text-white font-bold gap-2 shadow-lg shadow-primary/30"
          >
            <Heart className="w-5 h-5 fill-white" />
            Like
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Main event room ──────────────────────────────────────────────────────────
export default function SpeedDatingEventPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();

  const [roundState, setRoundState] = useState<RoundState>('waiting');
  const [currentMatch, setCurrentMatch] = useState<Match | null>(null);
  const [roundNumber, setRoundNumber] = useState(0);
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes
  const [totalRounds] = useState(5);
  const [matchesLiked, setMatchesLiked] = useState<string[]>([]);
  const [mutualMatches, setMutualMatches] = useState<Match[]>([]);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const matchQueue = useRef<Match[]>([...MOCK_MATCHES].sort(() => Math.random() - 0.5));

  // Agora
  const channelId = `speed-dating-${eventId}`;
  const agora = useAgora({ channel: channelId, role: 'host' });

  // Start event flow
  useEffect(() => {
    // Simulate waiting → matching → active
    const waitTimer = setTimeout(() => {
      setRoundState('matching');
      setTimeout(() => {
        startNextRound();
      }, 2000);
    }, 3000);
    return () => clearTimeout(waitTimer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const startNextRound = useCallback(() => {
    if (roundNumber >= totalRounds) {
      endEvent();
      return;
    }
    const nextMatch = matchQueue.current[roundNumber];
    setCurrentMatch(nextMatch);
    setRoundNumber((n) => n + 1);
    setTimeLeft(180);
    setRoundState('active');
    agora.join();

    // Start countdown
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setRoundState('rating');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }, [roundNumber, totalRounds, agora]);

  const handleRate = (liked: boolean) => {
    if (liked && currentMatch) {
      setMatchesLiked((prev) => [...prev, currentMatch.id]);
      // Simulate mutual match (40% chance)
      if (Math.random() < 0.4) {
        setMutualMatches((prev) => [...prev, currentMatch]);
      }
    }
    setRoundState('matching');
    setTimeout(() => startNextRound(), 2000);
  };

  const endEvent = async () => {
    setRoundState('ended');
    await agora.leave();
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleLeave = async () => {
    await agora.leave();
    if (timerRef.current) clearInterval(timerRef.current);
    navigate('/speed-dating');
  };

  return (
    <>
      <title>Speed Dating Event — CupidsPoint</title>

      <div className="fixed inset-0 pt-16" style={{ background: '#080305', zIndex: 10 }}>
        {/* Top bar */}
        <div className="absolute top-16 left-0 right-0 z-30 flex items-center justify-between px-4 py-3 border-b border-border"
          style={{ background: 'rgba(13,6,8,0.9)', backdropFilter: 'blur(12px)' }}
        >
          <button
            onClick={handleLeave}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-semibold">Leave Event</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-foreground font-semibold">Round {roundNumber}</span>
              <span className="text-muted-foreground">/ {totalRounds}</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-2 text-sm">
              <Heart className="w-4 h-4 text-primary" />
              <span className="text-foreground font-semibold">{matchesLiked.length}</span>
              <span className="text-muted-foreground">liked</span>
            </div>
          </div>
        </div>

        {/* ── WAITING state ── */}
        <AnimatePresence>
          {roundState === 'waiting' && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center z-40"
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
              <h2
                className="text-3xl font-bold text-foreground mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Getting Ready...
              </h2>
              <p className="text-muted-foreground text-sm">Matching you with {totalRounds} amazing people</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── MATCHING state ── */}
        <AnimatePresence>
          {roundState === 'matching' && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center z-40"
              style={{ background: 'linear-gradient(160deg, #1A0A10 0%, #080305 100%)' }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' as const }}
                className="mb-6"
              >
                <Zap className="w-16 h-16 text-primary" />
              </motion.div>
              <h2
                className="text-3xl font-bold text-foreground mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Finding Your Next Match...
              </h2>
              <p className="text-muted-foreground text-sm">Round {roundNumber} of {totalRounds}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── ACTIVE state ── */}
        {roundState === 'active' && currentMatch && (
          <motion.div
            className="flex-1 flex flex-col relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Remote video (full screen) */}
            <div className="absolute inset-0 top-[72px]">
              {agora.remoteUsers[0]?.videoTrack ? (
                <VideoPlayer
                  videoTrack={agora.remoteUsers[0].videoTrack}
                  className="w-full h-full"
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{
                    background: `radial-gradient(ellipse at 50% 40%, rgba(232,24,90,0.15) 0%, #080305 65%)`,
                  }}
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/40 shadow-2xl shadow-primary/20">
                      <img src={currentMatch.photo} alt={currentMatch.name} className="w-full h-full object-cover" />
                    </div>
                    <p className="text-foreground font-semibold text-lg">{currentMatch.name}</p>
                    <p className="text-muted-foreground text-sm">Camera connecting…</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
            </div>

            {/* Local video (PiP) */}
            <div className="absolute top-24 right-4 rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl z-20"
              style={{ width: 120, height: 160 }}
            >
              {agora.localVideoTrack && agora.cameraEnabled ? (
                <VideoPlayer videoTrack={agora.localVideoTrack} className="w-full h-full" muted />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <VideoOff className="w-5 h-5 text-muted-foreground" />
                </div>
              )}
            </div>

            {/* Timer overlay (center top) */}
            <div className="absolute top-24 left-1/2 -translate-x-1/2 z-20">
              <motion.div
                className="rounded-3xl px-6 py-4"
                style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(12px)' }}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <RoundTimer seconds={timeLeft} total={180} />
              </motion.div>
            </div>

            {/* Match info (bottom left) */}
            <div className="absolute bottom-24 left-4 z-20 max-w-sm">
              <motion.div
                className="rounded-2xl p-4"
                style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(12px)' }}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
              >
                <h3
                  className="text-2xl font-bold text-white mb-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {currentMatch.name}, {currentMatch.age}
                </h3>
                <p className="text-white/70 text-sm mb-3">{currentMatch.bio}</p>
                <div className="flex flex-wrap gap-1.5">
                  {currentMatch.interests.map((int) => (
                    <span
                      key={int}
                      className="text-xs px-2 py-0.5 rounded-full text-white/80"
                      style={{ background: 'rgba(255,255,255,0.15)' }}
                    >
                      {int}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Controls (bottom center) */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
              <div className="flex items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={agora.toggleMic}
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                    agora.micEnabled
                      ? 'bg-white/15 backdrop-blur-sm text-white border border-white/20'
                      : 'bg-destructive/80 text-white border border-destructive'
                  }`}
                >
                  {agora.micEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={agora.toggleCamera}
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                    agora.cameraEnabled
                      ? 'bg-white/15 backdrop-blur-sm text-white border border-white/20'
                      : 'bg-destructive/80 text-white border border-destructive'
                  }`}
                >
                  {agora.cameraEnabled ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── RATING modal ── */}
        <AnimatePresence>
          {roundState === 'rating' && currentMatch && (
            <RatingModal match={currentMatch} onRate={handleRate} />
          )}
        </AnimatePresence>

        {/* ── ENDED state ── */}
        <AnimatePresence>
          {roundState === 'ended' && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center z-50"
              style={{ background: 'linear-gradient(160deg, #1A0A10 0%, #080305 100%)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center max-w-lg px-4"
              >
                <div className="text-6xl mb-6">🎉</div>
                <h2
                  className="text-4xl font-bold text-foreground mb-4"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Event Complete!
                </h2>
                <p className="text-muted-foreground mb-8">
                  You met {totalRounds} amazing {totalRounds === 1 ? 'person' : 'people'} and liked {matchesLiked.length}.
                </p>

                {mutualMatches.length > 0 && (
                  <div
                    className="rounded-3xl p-6 mb-8"
                    style={{ background: 'rgba(232,24,90,0.12)', border: '1px solid rgba(232,24,90,0.3)' }}
                  >
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <Heart className="w-6 h-6 text-primary fill-primary" />
                      <h3 className="text-xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                        {mutualMatches.length} Mutual {mutualMatches.length === 1 ? 'Match' : 'Matches'}!
                      </h3>
                    </div>
                    <div className="flex justify-center -space-x-3 mb-4">
                      {mutualMatches.map((m) => (
                        <div
                          key={m.id}
                          className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary shadow-lg"
                        >
                          <img src={m.photo} alt={m.name} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      They liked you back! Check your matches to start chatting.
                    </p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/profiles/matches">
                    <Button
                      size="lg"
                      className="bg-primary hover:bg-primary/90 text-white font-bold px-8 shadow-lg shadow-primary/30"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      View Matches
                    </Button>
                  </Link>
                  <Link to="/speed-dating">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-border text-foreground hover:bg-muted px-8"
                    >
                      Browse Events
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
