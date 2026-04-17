import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';
import {
  Heart,
  X,
  Star,
  Eye,
  MapPin,
  Video,
  Zap,
  Filter,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PROFILES, INTEREST_COLORS, type Profile } from '@/lib/profiles';
import MatchModal from '@/components/MatchModal';

// ── Swipe card ───────────────────────────────────────────────────────────────
function SwipeCard({
  profile,
  onSwipe,
  isTop,
  stackIndex,
}: {
  profile: Profile;
  onSwipe: (dir: 'left' | 'right' | 'super') => void;
  isTop: boolean;
  stackIndex: number;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-18, 0, 18]);
  const likeOpacity = useTransform(x, [20, 80], [0, 1]);
  const nopeOpacity = useTransform(x, [-80, -20], [1, 0]);
  const [photoIndex, setPhotoIndex] = useState(0);
  const dragStartX = useRef(0);

  const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      animate(x, 500, { duration: 0.3 });
      setTimeout(() => onSwipe('right'), 250);
    } else if (info.offset.x < -threshold) {
      animate(x, -500, { duration: 0.3 });
      setTimeout(() => onSwipe('left'), 250);
    } else {
      animate(x, 0, { type: 'spring', stiffness: 300, damping: 25 });
    }
  };

  const scale = 1 - stackIndex * 0.04;
  const yOffset = stackIndex * 12;

  return (
    <motion.div
      className="absolute inset-0 cursor-grab active:cursor-grabbing select-none"
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        scale,
        y: yOffset,
        zIndex: 10 - stackIndex,
      }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragStart={(_, info) => { dragStartX.current = info.point.x; }}
      onDragEnd={handleDragEnd}
      whileTap={isTop ? { scale: 1.02 } : {}}
    >
      <div
        className="w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
        style={{ background: '#1A0A10' }}
      >
        {/* Photo */}
        <div className="relative h-[65%]">
          <img
            src={profile.photos[photoIndex]}
            alt={profile.name}
            className="w-full h-full object-cover pointer-events-none"
            draggable={false}
          />

          {/* Photo dots */}
          <div className="absolute top-3 left-0 right-0 flex justify-center gap-1.5 px-4">
            {profile.photos.map((_, i) => (
              <button
                key={i}
                onPointerDown={(e) => { e.stopPropagation(); setPhotoIndex(i); }}
                className={`h-1 rounded-full transition-all duration-200 ${
                  i === photoIndex ? 'bg-white w-6' : 'bg-white/40 w-4'
                }`}
              />
            ))}
          </div>

          {/* Photo tap zones */}
          <div className="absolute inset-0 flex">
            <div
              className="w-1/2 h-full"
              onPointerDown={(e) => { e.stopPropagation(); setPhotoIndex((i) => Math.max(0, i - 1)); }}
            />
            <div
              className="w-1/2 h-full"
              onPointerDown={(e) => { e.stopPropagation(); setPhotoIndex((i) => Math.min(profile.photos.length - 1, i + 1)); }}
            />
          </div>

          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A10] via-transparent to-transparent" />

          {/* LIKE / NOPE stamps */}
          {isTop && (
            <>
              <motion.div
                className="absolute top-8 left-6 border-4 border-primary text-primary text-2xl font-black px-3 py-1 rounded-xl rotate-[-15deg]"
                style={{ opacity: likeOpacity, fontFamily: 'var(--font-heading)' }}
              >
                LIKE
              </motion.div>
              <motion.div
                className="absolute top-8 right-6 border-4 border-destructive text-destructive text-2xl font-black px-3 py-1 rounded-xl rotate-[15deg]"
                style={{ opacity: nopeOpacity, fontFamily: 'var(--font-heading)' }}
              >
                NOPE
              </motion.div>
            </>
          )}

          {/* Live badge */}
          {profile.isLive && (
            <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              <motion.div
                className="w-1.5 h-1.5 bg-white rounded-full"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              LIVE · {profile.viewers?.toLocaleString()}
            </div>
          )}

          {/* Verified */}
          {profile.verified && (
            <div className="absolute bottom-4 right-4 w-7 h-7 rounded-full bg-primary flex items-center justify-center shadow-lg">
              <Star className="w-3.5 h-3.5 text-white fill-white" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-5 flex flex-col gap-3">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2
                  className="text-2xl font-bold text-foreground"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {profile.name}, {profile.age}
                </h2>
                {/* Match score */}
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{
                    background: 'rgba(232,24,90,0.15)',
                    color: '#E8185A',
                    border: '1px solid rgba(232,24,90,0.3)',
                  }}
                >
                  {profile.matchScore}% match
                </span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground text-sm mt-0.5">
                <MapPin className="w-3.5 h-3.5" />
                {profile.location}
              </div>
            </div>
            {profile.isLive && (
              <Link to={`/live/room/room-${profile.id}`} onPointerDown={(e) => e.stopPropagation()}>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white text-xs h-8 px-3 shadow-md shadow-primary/30">
                  <Eye className="w-3 h-3 mr-1" /> Watch
                </Button>
              </Link>
            )}
          </div>

          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{profile.bio}</p>

          {/* Interests */}
          <div className="flex flex-wrap gap-1.5">
            {profile.interests.slice(0, 4).map((interest) => (
              <span
                key={interest}
                className="text-xs px-2.5 py-1 rounded-full font-medium"
                style={{
                  background: `${INTEREST_COLORS[interest] ?? '#E8185A'}18`,
                  color: INTEREST_COLORS[interest] ?? '#E8185A',
                  border: `1px solid ${INTEREST_COLORS[interest] ?? '#E8185A'}35`,
                }}
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Action button ────────────────────────────────────────────────────────────
function ActionBtn({
  onClick,
  icon: Icon,
  color,
  size = 'md',
  label,
}: {
  onClick: () => void;
  icon: React.ElementType;
  color: string;
  size?: 'sm' | 'md' | 'lg';
  label: string;
}) {
  const dims = size === 'lg' ? 'w-16 h-16' : size === 'md' ? 'w-14 h-14' : 'w-11 h-11';
  const iconSize = size === 'lg' ? 'w-7 h-7' : size === 'md' ? 'w-6 h-6' : 'w-5 h-5';

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={label}
      className={`${dims} rounded-full flex items-center justify-center shadow-lg transition-shadow duration-200`}
      style={{
        background: `${color}18`,
        border: `2px solid ${color}50`,
        color,
        boxShadow: `0 4px 20px ${color}25`,
      }}
    >
      <Icon className={iconSize} />
    </motion.button>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function DiscoverPage() {
  const [profiles, setProfiles] = useState<Profile[]>(PROFILES);
  const [matchedProfile, setMatchedProfile] = useState<Profile | null>(null);
  const [swipeHistory, setSwipeHistory] = useState<{ profile: Profile; dir: string }[]>([]);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  const topProfile = profiles[0];

  const handleSwipe = (dir: 'left' | 'right' | 'super') => {
    if (!topProfile) return;
    setSwipeHistory((h) => [...h, { profile: topProfile, dir }]);

    if (dir === 'right' || dir === 'super') {
      setLikedIds((s) => new Set([...s, topProfile.id]));
      // 40% chance of match
      if (Math.random() > 0.6) {
        setTimeout(() => setMatchedProfile(topProfile), 400);
      }
    }

    setProfiles((prev) => prev.slice(1));
  };

  const handleUndo = () => {
    if (!swipeHistory.length) return;
    const last = swipeHistory[swipeHistory.length - 1];
    setSwipeHistory((h) => h.slice(0, -1));
    setProfiles((prev) => [last.profile, ...prev]);
    if (last.dir === 'right' || last.dir === 'super') {
      setLikedIds((s) => {
        const next = new Set(s);
        next.delete(last.profile.id);
        return next;
      });
    }
  };

  return (
    <>
      <title>Discover — CupidsPoint</title>
      <meta name="description" content="Discover and match with people on CupidsPoint. Swipe, like, and connect in real time." />

      <div className="min-h-screen pt-16 flex flex-col" style={{ background: '#080305' }}>
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border max-w-lg mx-auto w-full">
          <h1
            className="text-2xl font-bold text-foreground"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Discover
          </h1>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              <Filter className="w-4 h-4" />
            </button>
            <Link to="/profiles/matches">
              <button className="relative w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                <Heart className="w-4 h-4" />
                {likedIds.size > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {likedIds.size}
                  </span>
                )}
              </button>
            </Link>
          </div>
        </div>

        {/* Card stack */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-4">
          <div className="w-full max-w-sm">
            {profiles.length > 0 ? (
              <>
                {/* Stack */}
                <div className="relative" style={{ height: 560 }}>
                  {profiles.slice(0, 3).map((profile, i) => (
                    <SwipeCard
                      key={profile.id}
                      profile={profile}
                      onSwipe={handleSwipe}
                      isTop={i === 0}
                      stackIndex={i}
                    />
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex items-center justify-center gap-4 mt-6">
                  <ActionBtn
                    onClick={handleUndo}
                    icon={Zap}
                    color="#F59E0B"
                    size="sm"
                    label="Undo"
                  />
                  <ActionBtn
                    onClick={() => handleSwipe('left')}
                    icon={X}
                    color="#EF4444"
                    size="lg"
                    label="Pass"
                  />
                  <ActionBtn
                    onClick={() => handleSwipe('super')}
                    icon={Star}
                    color="#06B6D4"
                    size="sm"
                    label="Super Like"
                  />
                  <ActionBtn
                    onClick={() => handleSwipe('right')}
                    icon={Heart}
                    color="#E8185A"
                    size="lg"
                    label="Like"
                  />
                  {topProfile?.isLive && (
                    <Link to={`/live/room/room-${topProfile.id}`}>
                      <ActionBtn
                        onClick={() => {}}
                        icon={Video}
                        color="#A855F7"
                        size="sm"
                        label="Watch Live"
                      />
                    </Link>
                  )}
                </div>

                {/* Swipe hint */}
                <p className="text-center text-xs text-muted-foreground mt-4">
                  Swipe right to like · Swipe left to pass
                </p>
              </>
            ) : (
              /* Empty state */
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center text-center py-20"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                  style={{ background: 'rgba(232,24,90,0.1)', border: '1px solid rgba(232,24,90,0.3)' }}
                >
                  <Heart className="w-9 h-9 text-primary" />
                </div>
                <h2
                  className="text-3xl font-bold text-foreground mb-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  You've seen everyone!
                </h2>
                <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                  Check back soon — new people join CupidsPoint every day.
                </p>
                <Button
                  onClick={() => setProfiles(PROFILES)}
                  className="bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/30"
                >
                  Start Over
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Match modal */}
      <MatchModal
        profile={matchedProfile}
        onClose={() => setMatchedProfile(null)}
        onMessage={() => {
          setMatchedProfile(null);
          // Navigate to matches page
          window.location.href = '/profiles/matches';
        }}
      />
    </>
  );
}
