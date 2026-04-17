export interface Profile {
  id: string;
  name: string;
  age: number;
  location: string;
  bio: string;
  photo: string;
  photos: string[];
  interests: string[];
  lookingFor: string;
  isLive: boolean;
  viewers?: number;
  matchScore: number; // 0-100
  verified: boolean;
  gender: 'woman' | 'man' | 'nonbinary';
}

export const PROFILES: Profile[] = [
  {
    id: 'sofia',
    name: 'Sofia',
    age: 26,
    location: 'Los Angeles, CA',
    bio: "Lover of sunsets, spontaneous road trips, and deep conversations over coffee. I believe in real connections — no games, no filters. Currently streaming on CupidsPoint to find someone who matches my energy ✨",
    photo: '/airo-assets/images/profiles/discover-1',
    photos: [
      '/airo-assets/images/profiles/discover-1',
      '/airo-assets/images/profiles/discover-3',
      '/airo-assets/images/profiles/discover-5',
    ],
    interests: ['Travel', 'Coffee', 'Yoga', 'Photography', 'Live Music'],
    lookingFor: 'Something real',
    isLive: true,
    viewers: 2847,
    matchScore: 94,
    verified: true,
    gender: 'woman',
  },
  {
    id: 'marcus',
    name: 'Marcus',
    age: 29,
    location: 'New York, NY',
    bio: "Architect by day, amateur chef by night. I'm on here because I believe the best connections happen in real time. Let's skip the small talk and actually vibe.",
    photo: '/airo-assets/images/profiles/discover-2',
    photos: [
      '/airo-assets/images/profiles/discover-2',
      '/airo-assets/images/profiles/discover-4',
      '/airo-assets/images/profiles/discover-6',
    ],
    interests: ['Cooking', 'Architecture', 'Jazz', 'Hiking', 'Art'],
    lookingFor: 'Long-term relationship',
    isLive: true,
    viewers: 1203,
    matchScore: 87,
    verified: true,
    gender: 'man',
  },
  {
    id: 'luna',
    name: 'Luna',
    age: 24,
    location: 'Miami, FL',
    bio: "Dancer, dreamer, and chronic overthinker. I laugh too loud and care too much — and I'm not sorry about either. Looking for someone who can keep up 🔥",
    photo: '/airo-assets/images/profiles/discover-3',
    photos: [
      '/airo-assets/images/profiles/discover-3',
      '/airo-assets/images/profiles/discover-1',
      '/airo-assets/images/profiles/discover-5',
    ],
    interests: ['Dance', 'Music', 'Beach', 'Foodie', 'Festivals'],
    lookingFor: 'Fun & see where it goes',
    isLive: true,
    viewers: 4521,
    matchScore: 91,
    verified: false,
    gender: 'woman',
  },
  {
    id: 'alex',
    name: 'Alex',
    age: 27,
    location: 'Chicago, IL',
    bio: "Software engineer who actually goes outside. I love board games, craft beer, and my dog Biscuit. Probably funnier in person than on here.",
    photo: '/airo-assets/images/profiles/discover-4',
    photos: [
      '/airo-assets/images/profiles/discover-4',
      '/airo-assets/images/profiles/discover-2',
      '/airo-assets/images/profiles/discover-6',
    ],
    interests: ['Tech', 'Dogs', 'Board Games', 'Craft Beer', 'Cycling'],
    lookingFor: 'Long-term relationship',
    isLive: false,
    matchScore: 78,
    verified: true,
    gender: 'man',
  },
  {
    id: 'jade',
    name: 'Jade',
    age: 25,
    location: 'Austin, TX',
    bio: "Musician and part-time astrologer (don't judge). I'm a Scorpio who believes in chemistry you can feel through a screen. Prove me right 💕",
    photo: '/airo-assets/images/profiles/discover-5',
    photos: [
      '/airo-assets/images/profiles/discover-5',
      '/airo-assets/images/profiles/discover-1',
      '/airo-assets/images/profiles/discover-3',
    ],
    interests: ['Music', 'Astrology', 'Concerts', 'Vintage', 'Poetry'],
    lookingFor: 'Something real',
    isLive: true,
    viewers: 1567,
    matchScore: 82,
    verified: true,
    gender: 'woman',
  },
  {
    id: 'ryan',
    name: 'Ryan',
    age: 30,
    location: 'Seattle, WA',
    bio: "Outdoor enthusiast, coffee snob, and terrible at bios. I'm better in person — or on camera, apparently. Ask me about my last hiking trip.",
    photo: '/airo-assets/images/profiles/discover-6',
    photos: [
      '/airo-assets/images/profiles/discover-6',
      '/airo-assets/images/profiles/discover-2',
      '/airo-assets/images/profiles/discover-4',
    ],
    interests: ['Hiking', 'Coffee', 'Photography', 'Kayaking', 'Reading'],
    lookingFor: 'Long-term relationship',
    isLive: false,
    matchScore: 73,
    verified: false,
    gender: 'man',
  },
];

export const INTEREST_COLORS: Record<string, string> = {
  Travel: '#E8185A',
  Coffee: '#F97316',
  Yoga: '#A855F7',
  Photography: '#06B6D4',
  'Live Music': '#EC4899',
  Cooking: '#F97316',
  Architecture: '#6366F1',
  Jazz: '#8B5CF6',
  Hiking: '#10B981',
  Art: '#E8185A',
  Dance: '#FF2D78',
  Music: '#A855F7',
  Beach: '#06B6D4',
  Foodie: '#F97316',
  Festivals: '#EC4899',
  Tech: '#6366F1',
  Dogs: '#F97316',
  'Board Games': '#8B5CF6',
  'Craft Beer': '#F59E0B',
  Cycling: '#10B981',
  Astrology: '#A855F7',
  Concerts: '#E8185A',
  Vintage: '#F97316',
  Poetry: '#EC4899',
  Kayaking: '#06B6D4',
  Reading: '#8B5CF6',
};
