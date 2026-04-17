import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  X,
  Star,
  MapPin,
  Eye,
  Video,
  Phone,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PROFILES, INTEREST_COLORS } from '@/lib/profiles';
import MatchModal from '@/components/MatchModal';

export default function ProfileDetailPage() {
  const { profileId } = useParams<{ profileId: string }>();
  const profile = PROFILES.find((p) => p.id === profileId);

  const [photoIndex, setPhotoIndex] = useState(0);
  const [liked, setLiked] = useState(false);
  const [matchedProfile, setMatchedProfile] = useState<typeof profile | null>(null);

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Profile not found</p>
          <Link to="/profiles">
            <Button variant="outline">Back to Discover</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleLike = () => {
    setLiked(true);
    if (Math.random() > 0.5) {
      setTimeout(() => setMatchedProfile(profile), 600);
    }
  };

  return (
    <>
      <title>{profile.name}, {profile.age} — CupidsPoint</title>

      <div className="min-h-screen pt-16" style={{ background: '#080305' }}>
        <div className="max-w-lg mx-auto">
          {/* Back */}
          <div className="px-4 py-3">
            <Link
              to="/profiles"
              className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Discover
            </Link>
          </div>

          {/* Photo gallery */}
          <div className="relative">
            <div className="relative h-[480px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={photoIndex}
                  src={profile.photos[photoIndex]}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#080305] via-transparent to-transparent" />

              {/* Photo nav */}
              {photoIndex > 0 && (
                <button
                  onClick={() => setPhotoIndex((i) => i - 1)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
              {photoIndex < profile.photos.length - 1 && (
                <button
                  onClick={() => setPhotoIndex((i) => i + 1)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}

              {/* Dots */}
              <div className="absolute top-4 left-0 right-0 flex justify-center gap-1.5">
                {profile.photos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPhotoIndex(i)}
                    className={`h-1 rounded-full transition-all duration-200 ${
                      i === photoIndex ? 'bg-white w-6' : 'bg-white/40 w-4'
                    }`}
                  />
                ))}
              </div>

              {/* Live badge */}
              {profile.isLive && (
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  <motion.div
                    className="w-1.5 h-1.5 bg-white rounded-full"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  LIVE · {profile.viewers?.toLocaleString()} watching
                </div>
              )}
            </div>

            {/* Name overlay */}
            <div className="absolute bottom-0 left-0 right-0 px-5 pb-5">
              <div className="flex items-end justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1
                      className="text-4xl font-bold text-white"
                      style={{ fontFamily: 'var(--font-heading)', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
                    >
                      {profile.name}, {profile.age}
                    </h1>
                    {profile.verified && (
                      <CheckCircle className="w-5 h-5 text-primary fill-primary/20" />
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-white/80 text-sm">
                    <MapPin className="w-3.5 h-3.5" />
                    {profile.location}
                  </div>
                </div>
                <span
                  className="text-sm font-bold px-3 py-1 rounded-full"
                  style={{
                    background: 'rgba(232,24,90,0.3)',
                    color: '#FF6B9D',
                    border: '1px solid rgba(232,24,90,0.5)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {profile.matchScore}% match
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-5 py-6 space-y-6">
            {/* Action buttons */}
            <div className="flex items-center gap-3">
              <Link to="/profiles" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full border-border text-muted-foreground hover:text-foreground gap-2"
                >
                  <X className="w-4 h-4 text-destructive" />
                  Pass
                </Button>
              </Link>
              {profile.isLive && (
                <Link to={`/live/room/room-${profile.id}`} className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full border-border gap-2 hover:border-secondary"
                  >
                    <Eye className="w-4 h-4 text-secondary" />
                    Watch
                  </Button>
                </Link>
              )}
              <Link to={`/call/${profile.id}`} className="flex-1">
                <Button
                  variant="outline"
                  className="w-full border-border gap-2 hover:border-primary"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  Call
                </Button>
              </Link>
              <Button
                onClick={handleLike}
                disabled={liked}
                className={`flex-1 gap-2 font-semibold ${
                  liked
                    ? 'bg-muted text-muted-foreground'
                    : 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30'
                }`}
              >
                <Heart className={`w-4 h-4 ${liked ? '' : 'fill-white'}`} />
                {liked ? 'Liked ✓' : 'Like'}
              </Button>
            </div>

            {/* About */}
            <div
              className="p-5 rounded-2xl border border-border"
              style={{ background: '#1A0A10' }}
            >
              <h3
                className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-3"
              >
                About
              </h3>
              <p className="text-foreground text-sm leading-relaxed">{profile.bio}</p>
            </div>

            {/* Looking for */}
            <div
              className="p-5 rounded-2xl border border-border"
              style={{ background: '#1A0A10' }}
            >
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                Looking For
              </h3>
              <span
                className="inline-block text-sm font-semibold px-4 py-2 rounded-full"
                style={{
                  background: 'rgba(232,24,90,0.15)',
                  color: '#E8185A',
                  border: '1px solid rgba(232,24,90,0.3)',
                }}
              >
                {profile.lookingFor}
              </span>
            </div>

            {/* Interests */}
            <div
              className="p-5 rounded-2xl border border-border"
              style={{ background: '#1A0A10' }}
            >
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-sm px-3 py-1.5 rounded-full font-medium"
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

            {/* Live stream CTA */}
            {profile.isLive && (
              <Link to={`/live/room/room-${profile.id}`}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="p-5 rounded-2xl border border-primary/30 flex items-center gap-4 cursor-pointer"
                  style={{ background: 'rgba(232,24,90,0.08)' }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(232,24,90,0.2)' }}
                  >
                    <Video className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-foreground font-semibold text-sm">
                      {profile.name} is live right now
                    </p>
                    <p className="text-muted-foreground text-xs mt-0.5">
                      {profile.viewers?.toLocaleString()} people watching
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </motion.div>
              </Link>
            )}

            {/* Super like */}
            <Button
              variant="outline"
              className="w-full border-border gap-2 hover:border-cyan-500 hover:text-cyan-400"
            >
              <Star className="w-4 h-4 text-cyan-400" />
              Super Like
            </Button>
          </div>
        </div>
      </div>

      <MatchModal
        profile={matchedProfile ?? null}
        onClose={() => setMatchedProfile(null)}
        onMessage={() => {
          setMatchedProfile(null);
          window.location.href = '/profiles/matches';
        }}
      />
    </>
  );
}
