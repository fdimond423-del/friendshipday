export interface Chapter {
  id: number;
  chapterNumber: number;
  title: string;
  subtitle: string;
  storyQuote: string;
  emotion: string;
  theme: 'sunny' | 'nature' | 'rain' | 'festival' | 'sunset' | 'night' | 'cozy' | 'party';
  particles: 'clouds' | 'birds' | 'rain' | 'sparkles' | 'leaves' | 'stars' | 'fireflies' | 'confetti';
  sceneType: 'park' | 'kites' | 'paperboat' | 'diwali' | 'farewell' | 'study' | 'city' | 'phone' | 'message' | 'train' | 'hug' | 'sunsetsilhouette' | 'campfire' | 'celebration';
  bgGradient: string;
  badgeColor: string;
}

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    chapterNumber: 1,
    title: "First Hello",
    subtitle: "The Beginning of Something Beautiful",
    storyQuote: "It started with a nervous smile and a tiny wave in a park full of sunshine. We didn't know then that this was the start of a lifetime bond.",
    emotion: "Nostalgia & Innocence",
    theme: "sunny",
    particles: "birds",
    sceneType: "park",
    bgGradient: "from-sky-400 via-sky-200 to-amber-100",
    badgeColor: "bg-sky-500/20 text-sky-800 border-sky-300"
  },
  {
    id: 2,
    chapterNumber: 2,
    title: "Childhood Adventures",
    subtitle: "Kites, Treehouses & Endless Laughs",
    storyQuote: "Running barefoot through green fields, chasing colorful kites, and building secret treehouse hideouts where time stood still.",
    emotion: "Pure Joy & Carefree Days",
    theme: "nature",
    particles: "leaves",
    sceneType: "kites",
    bgGradient: "from-emerald-400 via-teal-200 to-lime-100",
    badgeColor: "bg-emerald-500/20 text-emerald-800 border-emerald-300"
  },
  {
    id: 3,
    chapterNumber: 3,
    title: "Rainy Memories",
    subtitle: "Paper Boats & Puddle Splashes",
    storyQuote: "When the sky burst into rain, we didn't run inside. We made paper boats, floated our dreams, and shared one tiny umbrella.",
    emotion: "Warmth in Cold Rain",
    theme: "rain",
    particles: "rain",
    sceneType: "paperboat",
    bgGradient: "from-blue-600 via-indigo-400 to-slate-200",
    badgeColor: "bg-blue-500/20 text-blue-900 border-blue-300"
  },
  {
    id: 4,
    chapterNumber: 4,
    title: "Festival Fun",
    subtitle: "Sparklers, Colors & Sweets",
    storyQuote: "The bright glowing lights of festivals, sparklers in hand, sweet treats hidden from everyone else, and laughter echoing till midnight.",
    emotion: "Celebration & Magic",
    theme: "festival",
    particles: "sparkles",
    sceneType: "diwali",
    bgGradient: "from-amber-500 via-rose-500 to-indigo-900",
    badgeColor: "bg-amber-500/20 text-amber-900 border-amber-300"
  },
  {
    id: 5,
    chapterNumber: 5,
    title: "School Farewell",
    subtitle: "Tears, Shirts Signed & Promises Made",
    storyQuote: "Tossing graduation caps into the golden sunset. Signing each other's shirts with permanent markers and swearing to stay best friends forever.",
    emotion: "Bittersweet Goodbyes",
    theme: "sunset",
    particles: "leaves",
    sceneType: "farewell",
    bgGradient: "from-orange-500 via-amber-400 to-purple-600",
    badgeColor: "bg-orange-500/20 text-orange-900 border-orange-300"
  },
  {
    id: 6,
    chapterNumber: 6,
    title: "College Dreams",
    subtitle: "Late Night Coffee & Big Ambitions",
    storyQuote: "Late-night exam prep, cheap coffee cups, dream boards on the wall, and talking about how we'd conquer the world side by side.",
    emotion: "Hope & Ambition",
    theme: "cozy",
    particles: "sparkles",
    sceneType: "study",
    bgGradient: "from-indigo-600 via-purple-500 to-pink-300",
    badgeColor: "bg-indigo-500/20 text-indigo-900 border-indigo-300"
  },
  {
    id: 7,
    chapterNumber: 7,
    title: "Busy Careers",
    subtitle: "City Lights & Racing Clocks",
    storyQuote: "The quiet hustle of different cities, office desks, glowing computer screens, and calendars filled with endless meetings.",
    emotion: "Distance & Growing Up",
    theme: "night",
    particles: "stars",
    sceneType: "city",
    bgGradient: "from-slate-900 via-indigo-950 to-blue-900",
    badgeColor: "bg-slate-500/20 text-slate-200 border-slate-700"
  },
  {
    id: 8,
    chapterNumber: 8,
    title: "Missed Calls",
    subtitle: "Life Got Fast, Time Got Short",
    storyQuote: "Days turned into weeks. Unanswered text messages, missed phone calls, and that silent fear that distance might fade our bond.",
    emotion: "Longing & Concern",
    theme: "night",
    particles: "stars",
    sceneType: "phone",
    bgGradient: "from-gray-900 via-slate-900 to-indigo-900",
    badgeColor: "bg-purple-500/20 text-purple-200 border-purple-800"
  },
  {
    id: 9,
    chapterNumber: 9,
    title: "Unexpected Message",
    subtitle: "'Hey! Are you free this weekend?'",
    storyQuote: "A sudden ping on a Friday night: 'I'm coming to your city. Let's meet!' Just one text erased years of distance in a fraction of a second.",
    emotion: "Instant Excitement & Relief",
    theme: "cozy",
    particles: "sparkles",
    sceneType: "message",
    bgGradient: "from-violet-600 via-purple-600 to-pink-500",
    badgeColor: "bg-pink-500/20 text-pink-100 border-pink-400"
  },
  {
    id: 10,
    chapterNumber: 10,
    title: "Journey Back Home",
    subtitle: "Train Windows & Golden Skies",
    storyQuote: "Watching the countryside roll past the window frame as the train sped back home. Hearts thumping with childhood excitement.",
    emotion: "Anticipation & Warmth",
    theme: "sunset",
    particles: "birds",
    sceneType: "train",
    bgGradient: "from-amber-600 via-orange-500 to-purple-800",
    badgeColor: "bg-amber-500/20 text-amber-100 border-amber-400"
  },
  {
    id: 11,
    chapterNumber: 11,
    title: "The Reunion",
    subtitle: "Like Not a Single Day Had Passed",
    storyQuote: "A tight hug at the cafe door, loud laughter, and instant banter. Real friendship doesn't care about time or space.",
    emotion: "Overwhelming Joy",
    theme: "sunny",
    particles: "sparkles",
    sceneType: "hug",
    bgGradient: "from-rose-500 via-pink-400 to-amber-200",
    badgeColor: "bg-rose-500/20 text-rose-900 border-rose-300"
  },
  {
    id: 12,
    chapterNumber: 12,
    title: "Golden Sunset",
    subtitle: "Sitting Together Looking at the Horizon",
    storyQuote: "Sitting on our old spot on top of the hill. Watching the golden sun dip below the horizon, feeling grateful for every single step.",
    emotion: "Peace & Gratitude",
    theme: "sunset",
    particles: "leaves",
    sceneType: "sunsetsilhouette",
    bgGradient: "from-amber-500 via-rose-600 to-indigo-900",
    badgeColor: "bg-amber-500/20 text-amber-200 border-amber-400"
  },
  {
    id: 13,
    chapterNumber: 13,
    title: "Night of Memories",
    subtitle: "Campfire, Guitars & Dancing Fireflies",
    storyQuote: "A crackling bonfire, acoustic guitar strums, glowing fireflies in the trees, and promises to never lose touch ever again.",
    emotion: "Deep Bond & Tranquility",
    theme: "night",
    particles: "fireflies",
    sceneType: "campfire",
    bgGradient: "from-indigo-950 via-slate-900 to-amber-950",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-700"
  },
  {
    id: 14,
    chapterNumber: 14,
    title: "Happy Friendship Day!",
    subtitle: "Forever Best Friends",
    storyQuote: "To the laughter we shared, the tears we wiped, and the unshakeable bond we carry. Happy Friendship Day to my best friend for life!",
    emotion: "Grand Celebration & Love",
    theme: "party",
    particles: "confetti",
    sceneType: "celebration",
    bgGradient: "from-fuchsia-600 via-pink-500 to-amber-400",
    badgeColor: "bg-fuchsia-500/20 text-fuchsia-100 border-fuchsia-300"
  }
];
