import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Video, Users, Eye, Heart, Zap, Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Mock live rooms data
const MOCK_ROOMS = [
  {
    id: 'room-sofia',
    name: 'Sofia_Rose',
    title: 'Dating Vibes & Good Energy ✨',
    viewers: 2847,
    tag: 'Dating Vibes',
    tagColor: '#E8185A',
    avatar: 'S',
    avatarColor: '#E8185A',
    isLive: true,
    hearts: 1240,
  },
  {
    id: 'room-marcus',
    name: 'Marcus_J',
    title: 'Speed Dating Round — Join Now!',
    viewers: 1203,
    tag: 'Speed Dating',
    tagColor: '#7B1FA2',
    avatar: 'M',
    avatarColor: '#7B1FA2',
    isLive: true,
    hearts: 890,
  },
  {
    id: 'room-luna',
    name: 'Luna_Star',
    title: 'Reality Show — Who Will I Match? 🔥',
    viewers: 4521,
    tag: 'Reality Show',
    tagColor: '#FF2D78',
    avatar: 'L',
    avatarColor: '#FF2D78',
    isLive: true,
    hearts: 3100,
  },
  {
    id: 'room-alex',
    name: 'Alex_K',
    title: 'First Date Nerves — Chat With Me',
    viewers: 892,
    tag: 'First Date',
    tagColor: '#A855F7',
    avatar: 'A',
    avatarColor: '#A855F7',
    isLive: true,
    hearts: 540,
  },
  {
    id: 'room-jade',
    name: 'Jade_M',
    title: 'Looking for My Person 💕',
    viewers: 1567,
    tag: 'Dating Vibes',
    tagColor: '#E8185A',
    avatar: 'J',
    avatarColor: '#EC4899',
    isLive: true,
    hearts: 720,
  },
  {
    id: 'room-ryan',
    name: 'Ryan_T',
    title: 'Chill Stream — Let\'s Talk',
    viewers: 445,
    tag: 'Chill',
    tagColor: '#06B6D4',
    avatar: 'R',
    avatarColor: '#06B6D4',
    isLive: true,
    hearts: 210,
  },
];

const TAGS = ['All', 'Dating Vibes', 'Speed Dating', 'Reality Show', 'First Date', 'Chill'];

export default function LiveRoomsPage() {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('All');

  const filtered = MOCK_ROOMS.filter((room) => {
    const matchesSearch =
      room.name.toLowerCase().includes(search.toLowerCase()) ||
      room.title.toLowerCase().includes(search.toLowerCase());
    const matchesTag = activeTag === 'All' || room.tag === activeTag;
    return matchesSearch && matchesTag;
  });

  return (
    <>
      <title>Live Rooms — CupidsPoint</title>
      <meta name="description" content="Browse live dating streams on CupidsPoint. Join a room, watch, chat, and find your match in real time." />

      <div className="min-h-screen pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <motion.div
                  className="w-2.5 h-2.5 bg-red-500 rounded-full"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <span className="text-primary text-sm font-semibold tracking-widest uppercase">
                  Live Now
                </span>
              </div>
              <h1
                className="text-4xl lg:text-5xl font-bold text-foreground"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Live Rooms
              </h1>
            </div>
            <Link to="/live/broadcast">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/30"
              >
                <Video className="w-5 h-5 mr-2" />
                Go Live
              </Button>
            </Link>
          </div>

          {/* Search + Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search rooms..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-card border-border"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    activeTag === tag
                      ? 'bg-primary text-white shadow-md shadow-primary/30'
                      : 'bg-muted text-muted-foreground hover:text-foreground border border-border'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Stats bar */}
          <div
            className="flex items-center gap-6 p-4 rounded-2xl border border-border mb-8"
            style={{ background: '#1A0A10' }}
          >
            <div className="flex items-center gap-2 text-sm">
              <Eye className="w-4 h-4 text-primary" />
              <span className="text-foreground font-semibold">11,475</span>
              <span className="text-muted-foreground">watching now</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-2 text-sm">
              <Video className="w-4 h-4 text-primary" />
              <span className="text-foreground font-semibold">{MOCK_ROOMS.length}</span>
              <span className="text-muted-foreground">live rooms</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-2 text-sm">
              <Heart className="w-4 h-4 text-primary" />
              <span className="text-foreground font-semibold">6,700+</span>
              <span className="text-muted-foreground">hearts sent today</span>
            </div>
          </div>

          {/* Room grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Start your own room card */}
            <Link to="/live/broadcast">
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                className="group rounded-2xl border-2 border-dashed border-border hover:border-primary/50 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center min-h-[280px] p-8 text-center"
                style={{ background: 'rgba(232,24,90,0.03)' }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200"
                  style={{ background: 'rgba(232,24,90,0.15)', border: '1px solid rgba(232,24,90,0.3)' }}
                >
                  <Plus className="w-7 h-7 text-primary" />
                </div>
                <h3
                  className="text-lg font-bold text-foreground mb-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Start Your Stream
                </h3>
                <p className="text-muted-foreground text-sm">Go live and let the world find you</p>
              </motion.div>
            </Link>

            {/* Live room cards */}
            {filtered.map((room, i) => (
              <Link key={room.id} to={`/live/room/${room.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl border border-border hover:border-primary/40 overflow-hidden cursor-pointer transition-all duration-300"
                  style={{ background: '#1A0A10' }}
                >
                  {/* Preview area */}
                  <div
                    className="relative h-44 flex items-center justify-center"
                    style={{
                      background: `radial-gradient(ellipse at center, ${room.avatarColor}25 0%, #0D0608 70%)`,
                    }}
                  >
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl font-bold border-2 group-hover:scale-105 transition-transform duration-300"
                      style={{
                        background: `linear-gradient(135deg, ${room.avatarColor}, ${room.avatarColor}80)`,
                        borderColor: room.avatarColor,
                        fontFamily: 'var(--font-heading)',
                      }}
                    >
                      {room.avatar}
                    </div>

                    {/* LIVE badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                      <motion.div
                        className="w-1.5 h-1.5 bg-white rounded-full"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                      LIVE
                    </div>

                    {/* Viewer count */}
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                      <Eye className="w-3 h-3" />
                      {room.viewers.toLocaleString()}
                    </div>

                    {/* Hearts */}
                    <div className="absolute bottom-3 right-3 flex items-center gap-1 text-xs text-white/70">
                      <Heart className="w-3 h-3 text-primary fill-primary" />
                      {room.hearts.toLocaleString()}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-foreground font-semibold text-sm">{room.name}</p>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          background: `${room.tagColor}20`,
                          color: room.tagColor,
                          border: `1px solid ${room.tagColor}40`,
                        }}
                      >
                        {room.tag}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                      {room.title}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Users className="w-3 h-3" />
                        {room.viewers.toLocaleString()} watching
                      </div>
                      <div className="flex-1" />
                      <Button
                        size="sm"
                        className="h-7 px-3 text-xs bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/20"
                      >
                        Join
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <Zap className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No rooms match your search.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
