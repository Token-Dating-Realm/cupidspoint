import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Volume2,
  VolumeX,
  ChevronUp,
  ChevronDown,
  Eye,
  Flame,
  Star,
  Send,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// ── Types ────────────────────────────────────────────────────────────────────
interface Episode {
  id: string;
  showTitle: string;
  episodeTitle: string;
  episodeNumber: number;
  season: number;
  description: string;
  thumbnail: string;
  duration: string; // e.g. "2:34"
  views: number;
  likes: number;
  comments: number;
  host: { name: string; photo: string };
  contestants: { name: string; photo: string; eliminated?: boolean }[];
  tags: string[];
  isLive: boolean;
  liveViewers?: number;
  poll?: { question: string; options: { label: string; votes: number }[] };
  bgGradient: string;
}

interface Comment {
  id: number;
  user: string;
  avatar: string;
  text: string;
  likes: number;
  time: string;
}

// ── Mock data ────────────────────────────────────────────────────────────────
const EPISODES: Episode[] = [
  {
    id: 'ep-1',
    showTitle: 'Love on Air',
    episodeTitle: 'The First Impression Rose',
    episodeNumber: 1,
    season: 3,
    description:
      "Twenty singles walk into the mansion — only one walks out with the rose. Tonight's premiere is full of drama, tears, and one unforgettable entrance. Who caught Sofia's eye?",
    thumbnail: '/airo-assets/images/profiles/discover-1',
    duration: '42:18',
    views: 284700,
    likes: 18420,
    comments: 3241,
    host: { name: 'Sofia', photo: '/airo-assets/images/profiles/discover-1' },
    contestants: [
      { name: 'Marcus', photo: '/airo-assets/images/profiles/discover-2' },
      { name: 'Alex', photo: '/airo-assets/images/profiles/discover-4' },
      { name: 'Ryan', photo: '/airo-assets/images/profiles/discover-6' },
    ],
    tags: ['Drama', 'First Impressions', 'Rose Ceremony'],
    isLive: false,
    poll: {
      question: 'Who should get the first rose?',
      options: [
        { label: 'Marcus', votes: 14200 },
        { label: 'Alex', votes: 8900 },
        { label: 'Ryan', votes: 5100 },
      ],
    },
    bgGradient: 'linear-gradient(160deg, #3D0A1A 0%, #0D0608 100%)',
  },
  {
    id: 'ep-2',
    showTitle: 'Cupid\'s Arena',
    episodeTitle: 'Speed Round: 60 Seconds to Impress',
    episodeNumber: 4,
    season: 1,
    description:
      "Luna puts 8 contestants through the ultimate speed dating gauntlet. 60 seconds each. No second chances. The crowd votes in real time — and the results are WILD.",
    thumbnail: '/airo-assets/images/profiles/discover-3',
    duration: '28:45',
    views: 452100,
    likes: 31800,
    comments: 5670,
    host: { name: 'Luna', photo: '/airo-assets/images/profiles/discover-3' },
    contestants: [
      { name: 'Marcus', photo: '/airo-assets/images/profiles/discover-2' },
      { name: 'Ryan', photo: '/airo-assets/images/profiles/discover-6' },
      { name: 'Alex', photo: '/airo-assets/images/profiles/discover-4', eliminated: true },
    ],
    tags: ['Speed Dating', 'Audience Vote', 'Elimination'],
    isLive: true,
    liveViewers: 4521,
    poll: {
      question: 'Who impressed you most?',
      options: [
        { label: 'Marcus', votes: 22100 },
        { label: 'Ryan', votes: 18400 },
      ],
    },
    bgGradient: 'linear-gradient(160deg, #1A0A30 0%, #0D0608 100%)',
  },
  {
    id: 'ep-3',
    showTitle: 'The Jade Files',
    episodeTitle: 'Astrology Says… It\'s Complicated',
    episodeNumber: 7,
    season: 2,
    description:
      "Jade reads the birth charts of her top 3 matches live on air. The stars have spoken — but will she listen? One contestant's chart reveals a shocking secret.",
    thumbnail: '/airo-assets/images/profiles/discover-5',
    duration: '35:02',
    views: 156700,
    likes: 12300,
    comments: 2180,
    host: { name: 'Jade', photo: '/airo-assets/images/profiles/discover-5' },
    contestants: [
      { name: 'Marcus', photo: '/airo-assets/images/profiles/discover-2' },
      { name: 'Alex', photo: '/airo-assets/images/profiles/discover-4' },
      { name: 'Ryan', photo: '/airo-assets/images/profiles/discover-6', eliminated: true },
    ],
    tags: ['Astrology', 'Drama', 'Twist'],
    isLive: false,
    poll: {
      question: 'Should Jade trust the stars?',
      options: [
        { label: 'Yes, always!', votes: 9800 },
        { label: 'Follow her heart', votes: 7200 },
      ],
    },
    bgGradient: 'linear-gradient(160deg, #1A0A2A 0%, #0D0608 100%)',
  },
  {
    id: 'ep-4',
    showTitle: 'Love on Air',
    episodeTitle: 'The Hometown Reveal',
    episodeNumber: 6,
    season: 3,
    description:
      "Sofia visits the hometowns of her final 3. Awkward family dinners, surprise confessions, and one contestant who almost didn't make it back to the mansion.",
    thumbnail: '/airo-assets/images/profiles/discover-1',
    duration: '51:30',
    views: 389200,
    likes: 27600,
    comments: 4890,
    host: { name: 'Sofia', photo: '/airo-assets/images/profiles/discover-1' },
    contestants: [
      { name: 'Marcus', photo: '/airo-assets/images/profiles/discover-2' },
      { name: 'Alex', photo: '/airo-assets/images/profiles/discover-4', eliminated: true },
    ],
    tags: ['Hometown', 'Family Drama', 'Emotional'],
    isLive: false,
    poll: {
      question: 'Who has the best family?',
      options: [
        { label: 'Marcus\'s family', votes: 19400 },
        { label: 'Alex\'s family', votes: 11200 },
      ],
    },
    bgGradient: 'linear-gradient(160deg, #2A0A10 0%, #0D0608 100%)',
  },
  {
    id: 'ep-5',
    showTitle: 'Cupid\'s Arena',
    episodeTitle: 'The Final Showdown',
    episodeNumber: 10,
    season: 1,
    description:
      "It all comes down to this. Luna must choose between Marcus and Ryan in the most-watched finale in CupidsPoint history. 500K viewers. One rose. No going back.",
    thumbnail: '/airo-assets/images/profiles/discover-3',
    duration: '1:02:14',
    views: 891000,
    likes: 74200,
    comments: 18900,
    host: { name: 'Luna', photo: '/airo-assets/images/profiles/discover-3' },
    contestants: [
      { name: 'Marcus', photo: '/airo-assets/images/profiles/discover-2' },
      { name: 'Ryan', photo: '/airo-assets/images/profiles/discover-6' },
    ],
    tags: ['Finale', 'Season Finale', 'Must Watch'],
    isLive: false,
    poll: {
      question: 'Who does Luna choose?',
      options: [
        { label: 'Marcus 🌹', votes: 41200 },
        { label: 'Ryan 💔', votes: 28900 },
      ],
    },
    bgGradient: 'linear-gradient(160deg, #1A0A20 0%, #0D0608 100%)',
  },
];

const MOCK_COMMENTS: Comment[] = [
  { id: 1, user: 'heartbreaker99', avatar: '💕', text: 'MARCUS IS EVERYTHING omg 😭', likes: 842, time: '2m' },
  { id: 2, user: 'realityqueen', avatar: '👑', text: 'The way she looked at him… I CANNOT', likes: 631, time: '5m' },
  { id: 3, user: 'cupidsfan', avatar: '🏹', text: 'This show is better than any Netflix dating show', likes: 419, time: '8m' },
  { id: 4, user: 'dramaalert', avatar: '🔥', text: 'Did anyone else catch that look in the background??', likes: 287, time: '12m' },
  { id: 5, user: 'loveisblind_fan', avatar: '💫', text: 'I voted Marcus 100 times no shame', likes: 203, time: '15m' },
  { id: 6, user: 'teampurple', avatar: '💜', text: 'Jade\'s astrology segment was iconic', likes: 178, time: '20m' },
];

// ── Helpers ──────────────────────────────────────────────────────────────────
function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

// ── Poll component ───────────────────────────────────────────────────────────
function PollWidget({ poll }: { poll: NonNullable<Episode['poll']> }) {
  const [voted, setVoted] = useState<number | null>(null);
  const total = poll.options.reduce((s, o) => s + o.votes, 0);

  return (
    <div
      className="rounded-2xl p-4 border border-white/10"
      style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(12px)' }}
    >
      <p className="text-white text-sm font-semibold mb-3">{poll.question}</p>
      <div className="space-y-2">
        {poll.options.map((opt, i) => {
          const pct = Math.round((opt.votes / total) * 100);
          const isVoted = voted === i;
          return (
            <button
              key={i}
              onClick={() => setVoted(i)}
              className="w-full relative rounded-xl overflow-hidden text-left transition-all duration-200"
              style={{
                border: `1px solid ${isVoted ? 'rgba(232,24,90,0.6)' : 'rgba(255,255,255,0.15)'}`,
                background: isVoted ? 'rgba(232,24,90,0.15)' : 'rgba(255,255,255,0.05)',
              }}
            >
              {/* Progress bar */}
              {voted !== null && (
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-xl"
                  style={{ background: isVoted ? 'rgba(232,24,90,0.25)' : 'rgba(255,255,255,0.08)' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' as const }}
                />
              )}
              <div className="relative flex items-center justify-between px-3 py-2.5">
                <span className="text-white text-sm font-medium">{opt.label}</span>
                {voted !== null && (
                  <span className="text-white/70 text-xs font-semibold">{pct}%</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
      {voted !== null && (
        <p className="text-white/50 text-xs mt-2 text-center">
          {formatCount(total)} votes
        </p>
      )}
    </div>
  );
}

// ── Comments drawer ──────────────────────────────────────────────────────────
function CommentsDrawer({
  open,
  onClose,
  episode,
}: {
  open: boolean;
  onClose: () => void;
  episode: Episode;
}) {
  const [comments, setComments] = useState(MOCK_COMMENTS);
  const [input, setInput] = useState('');
  const counter = useRef(100);

  const send = () => {
    if (!input.trim()) return;
    setComments((prev) => [
      { id: counter.current++, user: 'you', avatar: '😊', text: input.trim(), likes: 0, time: 'now' },
      ...prev,
    ]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="absolute inset-0 z-30"
            style={{ background: 'rgba(0,0,0,0.5)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="absolute bottom-0 left-0 right-0 z-40 rounded-t-3xl overflow-hidden flex flex-col"
            style={{
              background: '#1A0A10',
              border: '1px solid rgba(255,255,255,0.1)',
              maxHeight: '70%',
            }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 pb-3 border-b border-white/10">
              <h3 className="text-white font-semibold text-sm">
                {formatCount(episode.comments)} Comments
              </h3>
              <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Comments list */}
            <div className="flex-1 overflow-y-auto px-5 py-3 space-y-4">
              {comments.map((c) => (
                <div key={c.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm shrink-0">
                    {c.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-white text-xs font-semibold">{c.user}</span>
                      <span className="text-white/40 text-xs">{c.time}</span>
                    </div>
                    <p className="text-white/80 text-sm leading-relaxed">{c.text}</p>
                    <button className="flex items-center gap-1 mt-1 text-white/40 hover:text-white/70 transition-colors text-xs">
                      <Heart className="w-3 h-3" />
                      {c.likes > 0 && c.likes}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-white/10 flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Add a comment…"
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm"
              />
              <Button
                size="sm"
                onClick={send}
                disabled={!input.trim()}
                className="h-10 w-10 p-0 bg-primary hover:bg-primary/90 text-white shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ── Single episode card ──────────────────────────────────────────────────────
function EpisodeCard({
  episode,
  isActive,
}: {
  episode: Episode;
  isActive: boolean;
}) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [muted, setMuted] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [likeCount, setLikeCount] = useState(episode.likes);
  const [heartBurst, setHeartBurst] = useState(false);
  const [showPoll, setShowPoll] = useState(false);

  const handleLike = () => {
    if (!liked) {
      setLikeCount((n) => n + 1);
      setHeartBurst(true);
      setTimeout(() => setHeartBurst(false), 800);
    } else {
      setLikeCount((n) => n - 1);
    }
    setLiked((v) => !v);
  };

  const handleDoubleTap = useCallback(() => {
    if (!liked) {
      setLiked(true);
      setLikeCount((n) => n + 1);
    }
    setHeartBurst(true);
    setTimeout(() => setHeartBurst(false), 800);
  }, [liked]);

  return (
    <div
      className="relative w-full h-full flex-shrink-0 overflow-hidden"
      style={{ background: episode.bgGradient }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={episode.thumbnail}
          alt={episode.episodeTitle}
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0" style={{ background: episode.bgGradient, opacity: 0.7 }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40" />
      </div>

      {/* Double-tap to like overlay */}
      <div className="absolute inset-0 z-10" onDoubleClick={handleDoubleTap} />

      {/* Heart burst on double tap */}
      <AnimatePresence>
        {heartBurst && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 1 }}
              animate={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' as const }}
            >
              <Heart className="w-24 h-24 text-primary fill-primary drop-shadow-2xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LIVE badge */}
      {episode.isLive && (
        <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
          <motion.div
            className="w-1.5 h-1.5 bg-white rounded-full"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          LIVE · {formatCount(episode.liveViewers ?? 0)}
        </div>
      )}

      {/* Mute button */}
      <button
        onClick={() => setMuted((v) => !v)}
        className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white transition-colors"
      >
        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>

      {/* Right action bar */}
      <div className="absolute right-4 bottom-32 z-20 flex flex-col items-center gap-5">
        {/* Host avatar */}
        <Link to={`/profiles/${episode.host.name.toLowerCase()}`} className="flex flex-col items-center gap-1">
          <div className="relative">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary shadow-lg shadow-primary/30">
              <img src={episode.host.photo} alt={episode.host.name} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-5 h-5 bg-primary rounded-full flex items-center justify-center border-2 border-black">
              <span className="text-white text-xs font-bold">+</span>
            </div>
          </div>
        </Link>

        {/* Like */}
        <button onClick={handleLike} className="flex flex-col items-center gap-1">
          <motion.div
            whileTap={{ scale: 1.3 }}
            className="w-11 h-11 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center"
          >
            <Heart
              className={`w-6 h-6 transition-colors duration-200 ${liked ? 'text-primary fill-primary' : 'text-white'}`}
            />
          </motion.div>
          <span className="text-white text-xs font-semibold">{formatCount(likeCount)}</span>
        </button>

        {/* Comments */}
        <button onClick={() => setCommentsOpen(true)} className="flex flex-col items-center gap-1">
          <div className="w-11 h-11 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <span className="text-white text-xs font-semibold">{formatCount(episode.comments)}</span>
        </button>

        {/* Save */}
        <button onClick={() => setSaved((v) => !v)} className="flex flex-col items-center gap-1">
          <div className="w-11 h-11 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
            <Bookmark
              className={`w-6 h-6 transition-colors duration-200 ${saved ? 'text-yellow-400 fill-yellow-400' : 'text-white'}`}
            />
          </div>
          <span className="text-white text-xs font-semibold">{saved ? 'Saved' : 'Save'}</span>
        </button>

        {/* Share */}
        <button className="flex flex-col items-center gap-1">
          <div className="w-11 h-11 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
            <Share2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-white text-xs font-semibold">Share</span>
        </button>

        {/* Poll toggle */}
        {episode.poll && (
          <button onClick={() => setShowPoll((v) => !v)} className="flex flex-col items-center gap-1">
            <div
              className={`w-11 h-11 rounded-full backdrop-blur-sm flex items-center justify-center transition-colors ${showPoll ? 'bg-primary' : 'bg-black/30'}`}
            >
              <Flame className="w-6 h-6 text-white" />
            </div>
            <span className="text-white text-xs font-semibold">Vote</span>
          </button>
        )}
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-0 left-0 right-0 z-20 px-4 pb-6 pr-20">
        {/* Show + episode */}
        <div className="flex items-center gap-2 mb-2">
          <span
            className="text-xs font-bold px-2.5 py-1 rounded-full"
            style={{
              background: 'rgba(232,24,90,0.3)',
              color: '#FF6B9D',
              border: '1px solid rgba(232,24,90,0.5)',
              backdropFilter: 'blur(8px)',
            }}
          >
            {episode.showTitle}
          </span>
          <span className="text-white/60 text-xs">
            S{episode.season} E{episode.episodeNumber}
          </span>
          <span className="text-white/40 text-xs">· {episode.duration}</span>
        </div>

        {/* Title */}
        <h2
          className="text-2xl font-bold text-white mb-2 leading-tight"
          style={{ fontFamily: 'var(--font-heading)', textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}
        >
          {episode.episodeTitle}
        </h2>

        {/* Description */}
        <p className="text-white/70 text-sm leading-relaxed mb-3 line-clamp-2">
          {episode.description}
        </p>

        {/* Contestants */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex -space-x-2">
            {episode.contestants.map((c) => (
              <div
                key={c.name}
                className={`w-7 h-7 rounded-full overflow-hidden border-2 ${c.eliminated ? 'border-white/20 opacity-40 grayscale' : 'border-primary/60'}`}
              >
                <img src={c.photo} alt={c.name} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <span className="text-white/60 text-xs">
            {episode.contestants.filter((c) => !c.eliminated).length} remaining
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {episode.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-full text-white/70"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}
            >
              #{tag.replace(' ', '')}
            </span>
          ))}
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-4 text-white/50 text-xs">
          <span className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            {formatCount(episode.views)}
          </span>
          <span className="flex items-center gap-1">
            <Heart className="w-3 h-3" />
            {formatCount(likeCount)}
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle className="w-3 h-3" />
            {formatCount(episode.comments)}
          </span>
        </div>

        {/* Poll widget */}
        <AnimatePresence>
          {showPoll && episode.poll && (
            <motion.div
              className="mt-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
            >
              <PollWidget poll={episode.poll} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Comments drawer */}
      <CommentsDrawer
        open={commentsOpen}
        onClose={() => setCommentsOpen(false)}
        episode={episode}
      />
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function RealityFeedPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef(0);
  const isDragging = useRef(false);

  const goTo = useCallback(
    (dir: 1 | -1) => {
      setCurrentIndex((i) => Math.max(0, Math.min(EPISODES.length - 1, i + dir)));
    },
    []
  );

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') goTo(1);
      if (e.key === 'ArrowUp') goTo(-1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goTo]);

  // Touch swipe
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    isDragging.current = true;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const delta = touchStartY.current - e.changedTouches[0].clientY;
    if (Math.abs(delta) > 50) goTo(delta > 0 ? 1 : -1);
    isDragging.current = false;
  };

  // Wheel scroll
  const lastWheel = useRef(0);
  const onWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastWheel.current < 600) return;
    lastWheel.current = now;
    goTo(e.deltaY > 0 ? 1 : -1);
  };

  return (
    <>
      <title>Reality Feed — CupidsPoint</title>
      <meta name="description" content="Watch dating reality shows on CupidsPoint. Vote for contestants, comment live, and follow your favourite shows." />

      <div className="fixed inset-0 pt-16" style={{ background: '#080305', zIndex: 10 }}>
        {/* Top bar */}
        <div className="absolute top-16 left-0 right-0 z-30 flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-3">
            <button className="text-white font-semibold text-sm border-b-2 border-primary pb-0.5">
              For You
            </button>
            <button className="text-white/50 text-sm hover:text-white transition-colors">
              Following
            </button>
            <button className="text-white/50 text-sm hover:text-white transition-colors">
              Live
            </button>
          </div>
          <div className="flex items-center gap-1 text-white/50 text-xs">
            <Star className="w-3.5 h-3.5 text-yellow-400" />
            <span>{currentIndex + 1} / {EPISODES.length}</span>
          </div>
        </div>

        {/* Feed container */}
        <div
          ref={containerRef}
          className="w-full h-full overflow-hidden relative"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onWheel={onWheel}
        >
          <motion.div
            className="w-full"
            style={{ height: `${EPISODES.length * 100}%` }}
            animate={{ y: `-${(currentIndex / EPISODES.length) * 100}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
          >
            {EPISODES.map((ep, i) => (
              <div key={ep.id} className="w-full" style={{ height: `${100 / EPISODES.length}%` }}>
                <EpisodeCard episode={ep} isActive={i === currentIndex} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Nav arrows (desktop) */}
        <div className="hidden md:flex absolute right-20 bottom-1/2 translate-y-1/2 flex-col gap-3 z-30">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => goTo(-1)}
            disabled={currentIndex === 0}
            className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white disabled:opacity-30 border border-white/20 hover:border-white/40 transition-colors"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => goTo(1)}
            disabled={currentIndex === EPISODES.length - 1}
            className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white disabled:opacity-30 border border-white/20 hover:border-white/40 transition-colors"
          >
            <ChevronDown className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Progress dots */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-1.5">
          {EPISODES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`rounded-full transition-all duration-300 ${
                i === currentIndex ? 'w-1.5 h-6 bg-primary' : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
